package cmd

import (
	"fmt"
	"os"

	"github.com/fatih/color"
	"github.com/spf13/cobra"
)

var rootCmd = &cobra.Command{
	Use:   "filemanager",
	Short: "A powerful file management CLI tool",
	Long: color.CyanString(`
╔═══════════════════════════════════════╗
║           FileManager CLI             ║
║     เครื่องมือจัดการไฟล์ที่ทรงพลัง      ║
╚═══════════════════════════════════════╝

FileManager เป็นเครื่องมือ command line ที่ช่วยให้คุณ
จัดการไฟล์และโฟลเดอร์ได้อย่างมีประสิทธิภาพ

ฟีเจอร์หลัก:
• แสดงรายการไฟล์และโฟลเดอร์
• ค้นหาไฟล์ตามเงื่อนไขต่างๆ
• สร้าง คัดลอก และลบไฟล์
• แสดงสถิติและข้อมูลไฟล์
• จัดการโฟลเดอร์

ใช้ 'filemanager help [command]' สำหรับข้อมูลเพิ่มเติม`),
	Run: func(cmd *cobra.Command, args []string) {
		// แสดงข้อความต้อนรับเมื่อไม่มี command
		fmt.Println(color.GreenString("🎉 ยินดีต้อนรับสู่ FileManager CLI!"))
		fmt.Println(color.YellowString("💡 ใช้ 'filemanager help' เพื่อดูคำสั่งที่ใช้ได้"))
		fmt.Println(color.BlueString("📁 ใช้ 'filemanager list' เพื่อดูไฟล์ในโฟลเดอร์ปัจจุบัน"))
	},
}

// Execute เรียกใช้ root command
func Execute() error {
	return rootCmd.Execute()
}

func init() {
	// เพิ่ม global flags ถ้าต้องการ
	// rootCmd.PersistentFlags().BoolVarP(&verbose, "verbose", "v", false, "verbose output")
}