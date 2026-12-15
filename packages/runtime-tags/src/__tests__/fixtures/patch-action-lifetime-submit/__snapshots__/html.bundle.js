// template.marko
_shells({ a: "a !a2; E m%;<form method=POST action=/send><button> </button></form><!><!>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let receipt = null;
	const $sendFn = _resume_scoped(function() {
		receipt = new Promise((resolve) => {
			globalThis.settleReceipt = resolve;
		});
	}, "a0", $scope0_id);
	let [send, pending] = _action($scope0_id, "a1");
	_html(`<form method=POST action=/send><button>${_text_mark($scope0_id, "b", pending ? "sending" : "send", 1, 0, 0)}</button></form>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (receipt) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", receipt, (r) => {
				const $scope2_id = _scope_id();
				_html(`<i>${_text_mark($scope2_id, "a", r)}</i>`);
				_scope($scope2_id, {});
			}, void 0, 1);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "c");
	_script($scope0_id, "a2");
	_patch_write($scope0_id, "we", $sendFn, 1);
	_patch_write($scope0_id, "wg", send, 1);
	_patch_let($scope0_id, "a3", receipt);
	_scope($scope0_id, {
		e: $sendFn,
		g: send
	});
}, 1);
