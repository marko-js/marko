// template.marko
const $template = "<form method=POST action=/send><button> </button></form><!><!>";
const $walks = " E m%c";
const $setup = [[], ["__tests__/template.marko_0_send#6"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0_send#6; E m%;<form method=POST action=/send><button> </button></form><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let receipt = null;
	const $sendFn = _resume_scoped(function() {
		receipt = new Promise((resolve) => {
			globalThis.settleReceipt = resolve;
		});
	}, "__tests__/template.marko_0/sendFn2", $scope0_id);
	let [send, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#5/action");
	_html(`<form method=POST action=/send><button>${_text_mark($scope0_id, "#text/1", pending ? "sending" : "send", 1, 0, 0)}</button></form>${_el_mark($scope0_id, "#form/0")}`);
	_if(() => {
		if (receipt) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "#text/0", receipt, (r) => {
				const $scope2_id = _scope_id();
				_html(`<i>${_text_mark($scope2_id, "#text/0", r)}</i>`);
				_scope($scope2_id, {}, "__tests__/template.marko", "11:4");
			}, void 0, 1);
			_scope($scope1_id, {}, "__tests__/template.marko", "10:2");
			return 0;
		}
	}, $scope0_id, "#text/2");
	_script($scope0_id, "__tests__/template.marko_0_send#6");
	_patch_write($scope0_id, "PatchWrite:$sendFn", $sendFn, 1);
	_patch_write($scope0_id, "PatchWrite:send", send, 1);
	_patch_let($scope0_id, "__tests__/template.marko_0_receipt#3/fill", receipt);
	_scope($scope0_id, {
		$sendFn,
		send
	}, "__tests__/template.marko", 0, {
		$sendFn: 0,
		send: "2:10"
	});
}, 1);
