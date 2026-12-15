// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell !__tests__/template.marko_1_send#7; D lD ;<a href=/next> </a><p> </p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_msg = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let msg = input.msg;
			const $sendFn = _resume_scoped(function() {
				msg = "";
			}, "__tests__/template.marko_1/sendFn2", $scope1_id);
			let [send, pending] = _action($scope1_id, "__tests__/template.marko_1_$pattern#6/action");
			_html(`<a href=/next>${_text_mark($scope1_id, "#text/1", pending ? "sending" : "send", 1, 0, 0)}</a>${_el_mark($scope1_id, "#a/0")}<p>${_text_mark($scope1_id, "#text/2", msg)}</p>`);
			_script($scope1_id, "__tests__/template.marko_1_send#7");
			_patch_write($scope1_id, "PatchWrite:$sendFn", $sendFn, 1);
			_patch_write($scope1_id, "PatchWrite:send", send, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_msg#0:4/setup");
			_patch_let($scope1_id, "__tests__/template.marko_1_msg#3/fill", msg, 1, $scope0_reason, 1);
			_scope($scope1_id, {
				msg,
				$sendFn,
				send,
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id)
			}, "__tests__/template.marko", "1:2", {
				msg: "2:10",
				$sendFn: 0,
				send: "3:12"
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/template.marko_1*shell"], $scope0_reason, 0);
	$fg__input_msg && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_1_input_msg#0:4/setup", "input_msg");
	_scope($scope0_id, { input_msg: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.msg }, "__tests__/template.marko", 0, { input_msg: ["input.msg"] }) || $fg__input_msg && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_msg", input.msg, !_server_guard($scope0_reason, 1));
}, 1);
