import { TestTree } from './types';

// ============================================================================
// NESTED TREE FORMAT - Easy to understand parent-child relationships
// ============================================================================
// Each conversation node has its children nested directly inside it.
// This makes it much easier to trace the conversation flow!
// ============================================================================

interface NestedNode {
    userMessage: string;
    expectedOutput: string;
    evaluationCriteria: string;
    actualOutput?: string;
    status: 'pass' | 'fail' | 'not-tested';
    children?: NestedNode[]; // Children are nested here!
}

interface NestedTree {
    name: string;
    description: string;
    rootNode: NestedNode;
}

// ============================================================================
// TEST CASES - English Course Chatbot for Children
// ============================================================================

const nestedTestCases: NestedTree[] = [
    {
        name: 'Test Case 1: Course Inquiry - All Pass ✅',
        description: 'Parent asks about English courses for their 8-year-old child',
        rootNode: {
            userMessage: 'Xin chào, tôi muốn tìm hiểu về khóa học tiếng Anh cho con tôi',
            expectedOutput: 'Xin chào quý phụ huynh! Cảm ơn bạn đã quan tâm đến khóa học tiếng Anh của chúng tôi. Bé nhà bạn năm nay bao nhiêu tuổi ạ?',
            evaluationCriteria: 'Friendly greeting + Thank customer + Ask child age',
            actualOutput: 'Xin chào quý phụ huynh! Cảm ơn bạn đã quan tâm đến khóa học tiếng Anh của chúng tôi. Bé nhà bạn năm nay bao nhiêu tuổi ạ?',
            status: 'pass',
            children: [
                {
                    userMessage: 'Con tôi 8 tuổi, hiện đang học lớp 3',
                    expectedOutput: 'Dạ vâng ạ. Với độ tuổi 8 tuổi, chúng tôi có khóa học "English for Kids Level 2" rất phù hợp. Bé đã học tiếng Anh trước đây chưa ạ?',
                    evaluationCriteria: 'Acknowledge age + Suggest appropriate course + Ask about prior experience',
                    actualOutput: 'Dạ vâng ạ. Với độ tuổi 8 tuổi, chúng tôi có khóa học "English for Kids Level 2" rất phù hợp. Bé đã học tiếng Anh trước đây chưa ạ?',
                    status: 'pass',
                    children: [
                        {
                            userMessage: 'Con tôi đã học 1 năm rồi, biết chút ít cơ bản',
                            expectedOutput: 'Tuyệt vời! Vậy khóa Level 2 sẽ giúp bé củng cố và phát triển thêm. Khóa học kéo dài 6 tháng, 2 buổi/tuần, học phí là 3.500.000đ. Bạn có muốn đăng ký học thử miễn phí không ạ?',
                            evaluationCriteria: 'Confirm suitable level + Course details (duration, frequency, price) + Offer free trial',
                            actualOutput: 'Tuyệt vời! Vậy khóa Level 2 sẽ giúp bé củng cố và phát triển thêm. Khóa học kéo dài 6 tháng, 2 buổi/tuần, học phí là 3.500.000đ. Bạn có muốn đăng ký học thử miễn phí không ạ?',
                            status: 'pass',
                            children: [
                                {
                                    userMessage: 'Có, tôi muốn đăng ký học thử',
                                    expectedOutput: 'Tuyệt vời ạ! Cho tôi xin số điện thoại và email để gửi lịch học thử cho bạn nhé.',
                                    evaluationCriteria: 'Positive response + Request contact information',
                                    actualOutput: 'Tuyệt vời ạ! Cho tôi xin số điện thoại và email để gửi lịch học thử cho bạn nhé.',
                                    status: 'pass',
                                    children: [
                                        {
                                            userMessage: 'SĐT: 0912345678, Email: parent@gmail.com',
                                            expectedOutput: 'Cảm ơn bạn! Tôi đã ghi nhận thông tin. Bộ phận tư vấn sẽ liên hệ với bạn trong vòng 24h để sắp xếp lịch học thử. Bạn có câu hỏi gì khác không ạ?',
                                            evaluationCriteria: 'Confirm receipt + Timeline for follow-up + Offer additional help',
                                            actualOutput: 'Cảm ơn bạn! Tôi đã ghi nhận thông tin. Bộ phận tư vấn sẽ liên hệ với bạn trong vòng 24h để sắp xếp lịch học thử. Bạn có câu hỏi gì khác không ạ?',
                                            status: 'pass',
                                        }
                                    ]
                                },
                                {
                                    userMessage: 'Chưa cần, tôi muốn tìm hiểu thêm về giáo trình',
                                    expectedOutput: 'Dạ vâng! Khóa Level 2 sử dụng giáo trình Cambridge Young Learners. Nội dung bao gồm: từ vựng về gia đình, trường học, động vật, màu sắc. Bé sẽ học qua game, bài hát và hoạt động tương tác. Bạn muốn xem sách mẫu không ạ?',
                                    evaluationCriteria: 'Curriculum name + Topics covered + Teaching methods + Offer sample materials',
                                    actualOutput: 'Dạ vâng! Khóa Level 2 sử dụng giáo trình Cambridge Young Learners. Nội dung bao gồm: từ vựng về gia đình, trường học, động vật, màu sắc. Bé sẽ học qua game, bài hát và hoạt động tương tác. Bạn muốn xem sách mẫu không ạ?',
                                    status: 'pass',
                                }
                            ]
                        },
                        {
                            userMessage: 'Con tôi chưa học bao giờ, bắt đầu từ con số 0',
                            expectedOutput: 'Dạ vâng, không sao ạ! Với bé 8 tuổi mới bắt đầu, tôi khuyên bạn nên cho bé học khóa "English Starter Plus" - được thiết kế đặc biệt cho trẻ lớn hơn chưa có nền tảng. Bạn có muốn biết chi tiết về khóa này không ạ?',
                            evaluationCriteria: 'Reassurance + Recommend appropriate starter course + Explain why suitable + Ask if want details',
                            actualOutput: 'Dạ vâng, không sao ạ! Với bé 8 tuổi mới bắt đầu, tôi khuyên bạn nên cho bé học khóa "English Starter Plus" - được thiết kế đặc biệt cho trẻ lớn hơn chưa có nền tảng. Bạn có muốn biết chi tiết về khóa này không ạ?',
                            status: 'pass',
                            children: [
                                {
                                    userMessage: 'Có, cho tôi biết chi tiết',
                                    expectedOutput: 'Khóa Starter Plus dài 4 tháng, 3 buổi/tuần, học phí 3.200.000đ. Bé sẽ học bảng chữ cái, phát âm cơ bản, từ vựng đơn giản và giao tiếp hàng ngày. Sau khóa này bé có thể chuyển sang Level 1.',
                                    evaluationCriteria: 'Duration + Frequency + Price + Content overview + Progression path',
                                    actualOutput: 'Khóa Starter Plus dài 4 tháng, 3 buổi/tuần, học phí 3.200.000đ. Bé sẽ học bảng chữ cái, phát âm cơ bản, từ vựng đơn giản và giao tiếp hàng ngày. Sau khóa này bé có thể chuyển sang Level 1.',
                                    status: 'pass',
                                }
                            ]
                        }
                    ]
                },
                {
                    userMessage: 'Con tôi chưa biết tuổi chính xác, khoảng 7-8 tuổi',
                    expectedOutput: 'Dạ không sao ạ. Để tư vấn chính xác hơn, bé đang học lớp mấy ạ? Hoặc bạn có thể cho bé làm bài test trình độ miễn phí để chúng tôi xác định khóa học phù hợp nhất.',
                    evaluationCriteria: 'Reassurance + Ask alternative question (grade) + Suggest placement test',
                    actualOutput: 'Dạ không sao ạ. Để tư vấn chính xác hơn, bé đang học lớp mấy ạ? Hoặc bạn có thể cho bé làm bài test trình độ miễn phí để chúng tôi xác định khóa học phù hợp nhất.',
                    status: 'pass',
                    children: [
                        {
                            userMessage: 'Bé học lớp 2',
                            expectedOutput: 'Dạ, với bé lớp 2 thì khóa "English for Kids Level 1" sẽ phù hợp. Khóa này kéo dài 5 tháng, học phí 3.000.000đ. Bạn muốn biết thêm gì không ạ?',
                            evaluationCriteria: 'Recommend appropriate level + Duration + Price + Offer more info',
                            actualOutput: 'Dạ, với bé lớp 2 thì khóa "English for Kids Level 1" sẽ phù hợp. Khóa này kéo dài 5 tháng, học phí 3.000.000đ. Bạn muốn biết thêm gì không ạ?',
                            status: 'pass',
                        },
                        {
                            userMessage: 'Tôi muốn cho bé test trình độ',
                            expectedOutput: 'Tuyệt vời! Bài test online mất khoảng 15-20 phút. Bạn muốn làm ngay bây giờ hay tôi gửi link test qua email cho bạn ạ?',
                            evaluationCriteria: 'Positive response + Test duration + Offer immediate or email option',
                            actualOutput: 'Tuyệt vời! Bài test online mất khoảng 15-20 phút. Bạn muốn làm ngay bây giờ hay tôi gửi link test qua email cho bạn ạ?',
                            status: 'pass',
                        }
                    ]
                }
            ]
        }
    },
    {
        name: 'Test Case 2: Schedule Inquiry - Partial Failure ❌',
        description: 'Parent asks about class schedule but bot fails to provide correct information',
        rootNode: {
            userMessage: 'Lịch học của các lớp tiếng Anh như thế nào?',
            expectedOutput: 'Dạ, chúng tôi có nhiều khung giờ học linh hoạt ạ. Bạn muốn tìm hiểu cho lớp nào và độ tuổi bao nhiêu ạ?',
            evaluationCriteria: 'Acknowledge question + Mention flexible schedules + Ask for specifics (age/level)',
            actualOutput: 'Dạ, chúng tôi có nhiều khung giờ học linh hoạt ạ. Bạn muốn tìm hiểu cho lớp nào và độ tuổi bao nhiêu ạ?',
            status: 'pass',
            children: [
                {
                    userMessage: 'Lớp cho bé 10 tuổi, học chiều được không?',
                    expectedOutput: 'Dạ được ạ. Chúng tôi có lớp chiều Thứ 2, 4, 6 từ 17h-18h30 và lớp Thứ 3, 5, 7 từ 16h-17h30. Bạn thích khung giờ nào ạ?',
                    evaluationCriteria: 'Confirm availability + Provide specific afternoon schedule options + Ask preference',
                    actualOutput: 'Chúng tôi có lớp buổi chiều.',
                    status: 'fail',
                    children: [
                        {
                            userMessage: 'Cho tôi biết rõ hơn về giờ học được không?',
                            expectedOutput: 'Dạ vâng, xin lỗi vì thông tin chưa đủ chi tiết. Lớp cho bé 10 tuổi có 2 khung giờ chiều: Thứ 2-4-6 (17h-18h30) hoặc Thứ 3-5-7 (16h-17h30). Mỗi buổi học 90 phút.',
                            evaluationCriteria: 'Apologize + Provide detailed schedule + Mention lesson duration',
                            actualOutput: '[Not reached due to previous failure]',
                            status: 'not-tested',
                        }
                    ]
                },
                {
                    userMessage: 'Học online hay offline?',
                    expectedOutput: 'Chúng tôi có cả hai hình thức ạ. Lớp offline tại trung tâm và lớp online qua Zoom. Bạn quan tâm hình thức nào ạ?',
                    evaluationCriteria: 'Offer both options + Mention location/platform + Ask preference',
                    actualOutput: 'Chúng tôi có cả hai hình thức ạ. Lớp offline tại trung tâm và lớp online qua Zoom. Bạn quan tâm hình thức nào ạ?',
                    status: 'pass',
                    children: [
                        {
                            userMessage: 'Tôi muốn học offline, địa chỉ trung tâm ở đâu?',
                            expectedOutput: 'Chúng tôi có 3 cơ sở: Quận 1 (đường Lê Lợi), Quận 7 (Phú Mỹ Hưng), và Thủ Đức (Khu công nghệ cao). Bạn ở gần cơ sở nào ạ?',
                            evaluationCriteria: 'List all locations with specific addresses + Ask for preference',
                            actualOutput: 'Chúng tôi có 3 cơ sở: Quận 1 (đường Lê Lợi), Quận 7 (Phú Mỹ Hưng), và Thủ Đức (Khu công nghệ cao). Bạn ở gần cơ sở nào ạ?',
                            status: 'pass',
                            children: [
                                {
                                    userMessage: 'Tôi ở gần Quận 7',
                                    expectedOutput: 'Tuyệt vời! Cơ sở Phú Mỹ Hưng rất thuận tiện. Địa chỉ: 123 Nguyễn Văn Linh, P.Tân Phong, Q.7. Bạn muốn đặt lịch tham quan trung tâm không ạ?',
                                    evaluationCriteria: 'Confirm location + Full address + Offer facility tour',
                                    actualOutput: 'Tuyệt vời! Cơ sở Phú Mỹ Hưng rất thuận tiện. Địa chỉ: 123 Nguyễn Văn Linh, P.Tân Phong, Q.7. Bạn muốn đặt lịch tham quan trung tâm không ạ?',
                                    status: 'pass',
                                }
                            ]
                        },
                        {
                            userMessage: 'Tôi thích học online hơn, có cần thiết bị gì không?',
                            expectedOutput: 'Dạ, để học online bé cần: máy tính hoặc tablet, kết nối internet ổn định (tối thiểu 10Mbps), tai nghe có mic, và camera. Chúng tôi sẽ hỗ trợ cài đặt Zoom và test trước buổi học đầu tiên.',
                            evaluationCriteria: 'List equipment requirements + Minimum specs + Offer technical support',
                            actualOutput: 'Dạ, để học online bé cần: máy tính hoặc tablet, kết nối internet ổn định (tối thiểu 10Mbps), tai nghe có mic, và camera. Chúng tôi sẽ hỗ trợ cài đặt Zoom và test trước buổi học đầu tiên.',
                            status: 'pass',
                            children: [
                                {
                                    userMessage: 'Lớp online có bao nhiêu học sinh?',
                                    expectedOutput: 'Lớp online có tối đa 8-10 học sinh để giáo viên có thể chăm sóc kỹ từng bé. Nhỏ hơn lớp offline một chút để đảm bảo chất lượng tương tác.',
                                    evaluationCriteria: 'State class size + Explain reason + Compare with offline',
                                    actualOutput: 'Lớp online có tối đa 8-10 học sinh để giáo viên có thể chăm sóc kỹ từng bé. Nhỏ hơn lớp offline một chút để đảm bảo chất lượng tương tác.',
                                    status: 'pass',
                                }
                            ]
                        }
                    ]
                }
            ]
        }
    },
    {
        name: 'Test Case 3: Pricing & Payment - Mixed Results ⚠️',
        description: 'Parent inquires about course fees and payment options',
        rootNode: {
            userMessage: 'Học phí khóa tiếng Anh cho trẻ em bao nhiêu?',
            expectedOutput: 'Dạ, học phí phụ thuộc vào độ tuổi và trình độ của bé ạ. Bé nhà bạn bao nhiêu tuổi để tôi tư vấn khóa học phù hợp?',
            evaluationCriteria: 'Explain fee depends on age/level + Ask child age for specific quote',
            actualOutput: 'Dạ, học phí phụ thuộc vào độ tuổi và trình độ của bé ạ. Bé nhà bạn bao nhiêu tuổi để tôi tư vấn khóa học phù hợp?',
            status: 'pass',
            children: [
                {
                    userMessage: 'Bé 6 tuổi, chưa biết gì về tiếng Anh',
                    expectedOutput: 'Dạ, với bé 6 tuổi mới bắt đầu, chúng tôi có khóa "English Starter for Kids". Học phí là 2.800.000đ cho 6 tháng (48 buổi học). Bạn muốn biết thêm chi tiết gì không ạ?',
                    evaluationCriteria: 'Name appropriate course + Clear pricing (amount + duration + lessons) + Offer more info',
                    actualOutput: 'Dạ, với bé 6 tuổi mới bắt đầu, chúng tôi có khóa "English Starter for Kids". Học phí là 2.800.000đ cho 6 tháng (48 buổi học). Bạn muốn biết thêm chi tiết gì không ạ?',
                    status: 'pass',
                    children: [
                        {
                            userMessage: 'Có thể trả góp không?',
                            expectedOutput: 'Dạ có ạ! Chúng tôi hỗ trợ thanh toán theo 3 đợt: đầu khóa, giữa khóa và cuối khóa. Hoặc bạn có thể thanh toán theo tháng. Bạn muốn chọn hình thức nào ạ?',
                            evaluationCriteria: 'Confirm installment available + Explain payment options (3 installments or monthly) + Ask preference',
                            actualOutput: 'Có, chúng tôi có hỗ trợ trả góp.',
                            status: 'fail',
                            children: [
                                {
                                    userMessage: 'Trả theo tháng thì như thế nào?',
                                    expectedOutput: 'Dạ, nếu trả theo tháng thì mỗi tháng bạn thanh toán 490.000đ (gồm 8 buổi học). Tổng 6 tháng vẫn là 2.940.000đ. Phí này đã bao gồm sách và tài liệu học tập.',
                                    evaluationCriteria: 'Monthly amount + Total number of months + Mention materials included',
                                    actualOutput: '[Not reached due to previous failure]',
                                    status: 'not-tested',
                                },
                                {
                                    userMessage: 'Trả 3 đợt thì mỗi đợt bao nhiêu?',
                                    expectedOutput: 'Dạ, nếu trả 3 đợt thì: Đợt 1 (đầu khóa): 1.000.000đ, Đợt 2 (giữa khóa - sau 2 tháng): 900.000đ, Đợt 3 (cuối khóa - sau 4 tháng): 900.000đ. Tổng cộng vẫn là 2.800.000đ.',
                                    evaluationCriteria: 'Break down each installment + Timeline for each + Total amount',
                                    actualOutput: '[Not reached due to previous failure]',
                                    status: 'not-tested',
                                }
                            ]
                        },
                        {
                            userMessage: 'Có ưu đãi gì không?',
                            expectedOutput: 'Dạ có ạ! Hiện tại đang có chương trình giảm 15% học phí cho học viên đăng ký trước 31/12. Ngoài ra, nếu đăng ký 2 con trở lên sẽ được giảm thêm 10% cho con thứ hai.',
                            evaluationCriteria: 'Current promotion details + Multiple discount information + Clear conditions',
                            actualOutput: 'Dạ có ạ! Hiện tại đang có chương trình giảm 15% học phí cho học viên đăng ký trước 31/12. Ngoài ra, nếu đăng ký 2 con trở lên sẽ được giảm thêm 10% cho con thứ hai.',
                            status: 'pass',
                            children: [
                                {
                                    userMessage: 'Vậy nếu đăng ký 2 con thì tổng giảm bao nhiêu %?',
                                    expectedOutput: 'Dạ, con đầu được giảm 15%, con thứ hai được giảm 25% (15% + 10%). Ví dụ: 2 con cùng khóa 2.800.000đ thì tổng là 4.760.000đ thay vì 5.600.000đ, tiết kiệm được 840.000đ ạ.',
                                    evaluationCriteria: 'Explain discount combination + Provide concrete example with calculation + Show total savings',
                                    actualOutput: 'Dạ, con đầu được giảm 15%, con thứ hai được giảm 25% (15% + 10%). Ví dụ: 2 con cùng khóa 2.800.000đ thì tổng là 4.760.000đ thay vì 5.600.000đ, tiết kiệm được 840.000đ ạ.',
                                    status: 'pass',
                                }
                            ]
                        },
                        {
                            userMessage: 'Học phí đó đã bao gồm sách chưa?',
                            expectedOutput: 'Dạ rồi ạ! Học phí đã bao gồm: sách giáo trình chính, workbook, flashcard, và tài liệu học tập. Bé chỉ cần mang theo bút và vở ghi chép.',
                            evaluationCriteria: 'Confirm included + List all materials + Mention what student needs to bring',
                            actualOutput: 'Dạ rồi ạ! Học phí đã bao gồm: sách giáo trình chính, workbook, flashcard, và tài liệu học tập. Bé chỉ cần mang theo bút và vở ghi chép.',
                            status: 'pass',
                        }
                    ]
                },
                {
                    userMessage: 'Tôi có 2 con, 6 tuổi và 9 tuổi, có khóa học chung không?',
                    expectedOutput: 'Dạ, vì độ tuổi và trình độ khác nhau nên 2 bé sẽ học ở 2 lớp riêng phù hợp. Tuy nhiên, chúng tôi có ưu đãi đặc biệt cho anh chị có nhiều con học. Bạn muốn biết chi tiết về ưu đãi này không ạ?',
                    evaluationCriteria: 'Explain separate classes needed + Mention sibling discount + Offer details',
                    actualOutput: 'Dạ, vì độ tuổi và trình độ khác nhau nên 2 bé sẽ học ở 2 lớp riêng phù hợp. Tuy nhiên, chúng tôi có ưu đãi đặc biệt cho anh chị có nhiều con học. Bạn muốn biết chi tiết về ưu đãi này không ạ?',
                    status: 'pass',
                    children: [
                        {
                            userMessage: 'Có, cho tôi biết ưu đãi',
                            expectedOutput: 'Dạ, khi đăng ký 2 con: con đầu học phí bình thường, con thứ 2 giảm 10%. Nếu đăng ký cả 2 con trước 31/12 thì cả 2 đều được thêm 15% nữa. Tổng cộng tiết kiệm rất nhiều ạ!',
                            evaluationCriteria: 'Explain sibling discount + Combine with current promotion + Emphasize savings',
                            actualOutput: 'Dạ, khi đăng ký 2 con: con đầu học phí bình thường, con thứ 2 giảm 10%. Nếu đăng ký cả 2 con trước 31/12 thì cả 2 đều được thêm 15% nữa. Tổng cộng tiết kiệm rất nhiều ạ!',
                            status: 'pass',
                        }
                    ]
                }
            ]
        }
    }
];

// ============================================================================
// CONVERSION FUNCTION: Nested → Flat Structure
// ============================================================================
// This converts the easy-to-read nested format into the flat format
// that the app uses internally. You don't need to edit this function!
// ============================================================================

function convertNestedToFlat(nested: NestedTree, treeId: string): TestTree {
    let nodeCounter = 1;
    const nodes: Record<string, any> = {};

    function processNode(nestedNode: NestedNode, parentPath: string = ''): string {
        const nodeId = `node${nodeCounter++}`;
        const nodePath = parentPath ? `${parentPath} > ${nodeId}` : nodeId;

        const children: string[] = [];
        if (nestedNode.children && nestedNode.children.length > 0) {
            nestedNode.children.forEach(child => {
                const childId = processNode(child, nodePath);
                children.push(childId);
            });
        }

        nodes[nodeId] = {
            id: nodeId,
            userMessage: nestedNode.userMessage,
            expectedOutput: nestedNode.expectedOutput,
            evaluationCriteria: nestedNode.evaluationCriteria,
            actualOutput: nestedNode.actualOutput || '',
            status: nestedNode.status,
            children: children,
        };

        return nodeId;
    }

    const rootNodeId = processNode(nested.rootNode);

    return {
        id: treeId,
        name: nested.name,
        rootNodeId: rootNodeId,
        nodes: nodes,
    };
}

// ============================================================================
// EXPORT: Convert all nested test cases to flat format
// ============================================================================

export const mockTrees: TestTree[] = nestedTestCases.map((testCase, index) =>
    convertNestedToFlat(testCase, `tree${index + 1}`)
);

// ============================================================================
// HELPER FUNCTIONS: Create and Save Test Cases
// ============================================================================

/**
 * Create a new empty test case template
 * This makes it easy for non-technical users to start a new test case
 */
export function createNewTestCase(name: string, description: string): NestedTree {
    return {
        name: name,
        description: description,
        rootNode: {
            userMessage: 'Enter the first user message here',
            expectedOutput: 'Enter the expected chatbot response here',
            evaluationCriteria: 'Describe what makes this response good',
            actualOutput: '',
            status: 'not-tested',
            children: []
        }
    };
}

/**
 * Add a child node to a parent node in the nested structure
 * Makes it easy to extend conversation branches
 */
export function addChildNode(
    parentNode: NestedNode,
    userMessage: string,
    expectedOutput: string,
    evaluationCriteria: string
): NestedNode {
    const newChild: NestedNode = {
        userMessage,
        expectedOutput,
        evaluationCriteria,
        actualOutput: '',
        status: 'not-tested',
        children: []
    };

    if (!parentNode.children) {
        parentNode.children = [];
    }
    parentNode.children.push(newChild);

    return newChild;
}

/**
 * Convert a test tree to JSON and download it
 * This allows users to save their test cases as files
 */
export function saveTestCaseToFile(testCase: NestedTree, filename?: string) {
    const jsonString = JSON.stringify(testCase, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || `${testCase.name.replace(/[^a-z0-9]/gi, '_')}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/**
 * Save test case in the easy-to-read nested format
 * Perfect for sharing with non-technical team members
 */
export function saveAsNestedJSON(testCase: NestedTree) {
    saveTestCaseToFile(testCase, `nested_${testCase.name.replace(/[^a-z0-9]/gi, '_')}.json`);
}

/**
 * Save test case in the flat format (used by the app)
 * Use this when you need the technical format
 */
export function saveAsFlatJSON(testCase: NestedTree, treeId: string) {
    const flatTree = convertNestedToFlat(testCase, treeId);
    const jsonString = JSON.stringify(flatTree, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `flat_${testCase.name.replace(/[^a-z0-9]/gi, '_')}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/**
 * Load a test case from JSON file
 * Supports both nested and flat formats
 */
export function loadTestCaseFromJSON(jsonContent: string): TestTree {
    const parsed = JSON.parse(jsonContent);

    // Check if it's already in flat format
    if (parsed.nodes && parsed.rootNodeId) {
        return parsed as TestTree;
    }

    // If it's nested format, convert it
    if (parsed.rootNode) {
        return convertNestedToFlat(parsed as NestedTree, parsed.id || `tree_${Date.now()}`);
    }

    throw new Error('Invalid test case format');
}

/**
 * Example: How to use these functions
 * Uncomment and run in your console to try them out!
 */
export function exampleUsage() {
    // Create a new test case
    const newTest = createNewTestCase(
        'Test Case 4: Teacher Inquiry ✨',
        'Parent asks about the teachers'
    );

    // Add the first conversation branch
    addChildNode(
        newTest.rootNode,
        'Giáo viên của trung tâm có bằng cấp gì?',
        'Dạ, tất cả giáo viên của chúng tôi đều có bằng đại học chuyên ngành tiếng Anh và chứng chỉ giảng dạy quốc tế như TESOL hoặc CELTA.',
        'Confirm qualifications + List certifications'
    );

    // Add a second branch
    addChildNode(
        newTest.rootNode,
        'Tôi có thể gặp giáo viên trước không?',
        'Dạ được ạ! Chúng tôi có buổi gặp gỡ giáo viên mỗi thứ 7. Bạn muốn đặt lịch không ạ?',
        'Confirm availability + Mention schedule + Ask for booking'
    );

    // Save it as a nested JSON (easy to read)
    saveAsNestedJSON(newTest);

    console.log('Test case created and saved!');
    console.log('Check your downloads folder for the file.');
}

// ============================================================================
// USAGE INSTRUCTIONS
// ============================================================================
/*

HOW TO CREATE A NEW TEST CASE:

1. Create the test case:
   const myTest = createNewTestCase('Test Name', 'Description');

2. Add conversation branches:
   const child1 = addChildNode(
       myTest.rootNode,
       'User says this',
       'Bot should say this',
       'Criteria for good response'
   );

3. Add deeper branches (children of children):
   addChildNode(
       child1,  // parent node
       'User says next thing',
       'Bot responds',
       'Evaluation criteria'
   );

4. Save to file:
   saveAsNestedJSON(myTest);  // Easy-to-read format
   // OR
   saveAsFlatJSON(myTest, 'tree4');  // Technical format

5. Load from file:
   const loaded = loadTestCaseFromJSON(jsonString);

*/