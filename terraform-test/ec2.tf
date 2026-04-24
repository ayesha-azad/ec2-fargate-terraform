resource "aws_instance" "web-server" {
  ami = "ami-0a0823e4ea064404d"
  instance_type = "t3.micro"
  tags = {
    Name = "web-server"
  }
}