import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function testConnection() {
  try {
    console.log('🔌 Testing database connection...')
    
    await prisma.$connect()
    console.log('✅ Successfully connected to database')
    
    // Test a simple query
    const users = await prisma.user.findMany()
    console.log(`📊 Found ${users.length} users in database`)
    
    // Test creating a user (we'll delete it after)
    const testUser = await prisma.user.create({
      data: {
        email: 'test@example.com',
        password: 'hashed_password_here',
        name: 'Test User'
      }
    })
    console.log('✅ Successfully created test user:', testUser.email)
    
    // Clean up - delete the test user
    await prisma.user.delete({
      where: { id: testUser.id }
    })
    console.log('✅ Cleaned up test user')
    
  } catch (error) {
    console.error('❌ Database connection failed:', error)
  } finally {
    await prisma.$disconnect()
    console.log('🔌 Database connection closed')
  }
}

testConnection()