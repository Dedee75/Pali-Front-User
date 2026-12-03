/** @format */

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

import styles from './register-success.module.css';

export default function RegisterSuccess() {
	const router = useRouter();

	const [studentId, setStudentId] = useState('');
	const [batchName, setBatchName] = useState('');

	useEffect(() => {
		const savedStudentId =
			localStorage.getItem('registeredStudentCode') ?? '';

		const savedBatchName =
			localStorage.getItem('registeredBatchName') ?? '';

		if (!savedStudentId) {
			router.replace('/');
			return;
		}

		setStudentId(savedStudentId);
		setBatchName(savedBatchName);
	}, [router]);

	const handleConfirm = () => {
		localStorage.removeItem('registeredStudentCode');
		localStorage.removeItem('registeredBatchName');

		router.replace('/');
	};

	if (!studentId) {
		return null;
	}

	return (
		<main className={styles.page}>
			<section className={styles.card}>
				<div className={styles.successIcon} aria-hidden='true'>
					<svg
						width='34'
						height='34'
						viewBox='0 0 24 24'
						fill='none'
						stroke='currentColor'
						strokeWidth='2.2'
						strokeLinecap='round'
						strokeLinejoin='round'>
						<path d='M20 6 9 17l-5-5' />
					</svg>
				</div>

				<p className={styles.successLabel}>
					မှတ်ပုံတင်ခြင်း အောင်မြင်ပါသည်
				</p>

				<h1 className={styles.title}>
					သင့် Student ID
				</h1>

				<div className={styles.studentIdBox}>
					<span className={styles.studentId}>
						{studentId}
					</span>
				</div>

				{batchName && (
					<div className={styles.batchSection}>
						<span className={styles.batchLabel}>
							Batch
						</span>

						<span className={styles.batchName}>
							{batchName}
						</span>
					</div>
				)}

				<div className={styles.divider} />

				<p className={styles.notice}>
					မိမိ၏ ID နံပါတ်ကို သေချာစွာ သိမ်းဆည်းထားပါ။
					Screenshot ရိုက်၍လည်း သိမ်းထားနိုင်ပါသည်။
				</p>

				<button
					type='button'
					className={styles.confirmButton}
					onClick={handleConfirm}>
					သိပါပြီ
				</button>
			</section>
		</main>
	);
}
