// template.marko
const $template = "<form method=POST action=/chat><input name=msg><button>Send</button><!></form>";
const $walks = " D b b%l";
const $setup = [[], ["__tests__/template.marko_0", "__tests__/template.marko_0_send#15"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0 __tests__/template.marko_0_send#15; D b b%;<form method=POST action=/chat><input name=msg><button>Send</button><!></form>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;D ;<p> </p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_flash_issues_msg = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let msg = input.flash?.values?.msg ?? "";
	const $sendFn = _resume_scoped(function() {
		msg = "";
	}, "__tests__/template.marko_0/sendFn2", $scope0_id);
	let [send, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#14/action");
	_html(`<form method=POST action=/chat><input${_attr_input_value($scope0_id, "#input/1", msg, _resume_scoped((_new_msg) => msg = _new_msg, "__tests__/template.marko_0/valueChange", $scope0_id))} name=msg>${_el_mark($scope0_id, "#input/1")}<button${_attr("disabled", pending, $scope0_id, "#button/2", 0, 0)}>Send</button>${_el_mark($scope0_id, "#button/2")}`);
	_if(() => {
		if (input.flash?.issues?.msg) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "#text/0", input.flash.issues.msg, $wg__input_flash_issues_msg, $scope0_reason, 1)}</p>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_flash_issues_msg#0:10/setup");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:4");
			return 0;
		}
	}, $scope0_id, "#text/3", 1, $wg__input_flash_issues_msg, 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 1);
	_html(`</form>${_el_mark($scope0_id, "#form/0")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_script($scope0_id, "__tests__/template.marko_0_send#15");
	_patch_write($scope0_id, "PatchWrite:$sendFn", $sendFn, 1);
	_patch_write($scope0_id, "PatchWrite:send", send, 1);
	_patch_let($scope0_id, "__tests__/template.marko_0_msg#11/fill", msg, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		msg,
		$sendFn,
		send
	}, "__tests__/template.marko", 0, {
		msg: "1:8",
		$sendFn: 0,
		send: "2:10",
		"ControlledHandler:#input/1": ["valueChange"]
	});
}, 1);
