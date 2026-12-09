// template.marko
const $template = "<a href=/next> </a><p> </p><!><!>";
const $walks = " D lD l%c";
const $setup = [[[
	"PatchTryBody:#text/3",
	"__tests__/template.marko_1*content",
	"",
	"__tests__/template.marko_2*content"
]], ["__tests__/template.marko_0_send#12"]];
_shells({
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content;D ;<b> </b>",
	"__tests__/template.marko_1*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_3*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; D lD l%;<a href=/next> </a><p> </p><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_wait = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_wait__closures = new Set();
	let msg = input.msg;
	const $sendFn = _resume_scoped(function() {
		msg = "";
	}, "__tests__/template.marko_0/sendFn2", $scope0_id);
	let [send, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#11/action");
	_html(`<a href=/next>${_text_mark($scope0_id, "#text/1", pending ? "sending" : "send", 1, 0, 0)}</a>${_el_mark($scope0_id, "#a/0")}<p>${_text_mark($scope0_id, "#text/2", msg)}</p>`);
	_try($scope0_id, "#text/3", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.wait, (x) => {
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "#text/0", x, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</b>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "6:4");
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_wait#0:7/subscribe", 1);
		$wi__input_wait && _subscribe(_unfilled_if($scope0_reason, 1) && $input_wait__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:2"), _client_guard($scope0_reason, 1) && "__tests__/template.marko_1_input_wait#0:7/subscribe", 0);
		$wi__input_wait && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<i>loading</i>");
	}, void 0, "__tests__/template.marko_2*content");
	_script($scope0_id, "__tests__/template.marko_0_send#12");
	_patch_write($scope0_id, "PatchWrite:$sendFn", $sendFn, 1);
	_patch_write($scope0_id, "PatchWrite:send", send, 1);
	_patch_let($scope0_id, "__tests__/template.marko_0_msg#8/fill", msg, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		msg,
		$sendFn,
		send,
		"ClosureScopes:input_wait/14": $wi__input_wait && _unfilled_if($scope0_reason, 1) && $input_wait__closures
	}, "__tests__/template.marko", 0, {
		msg: "1:8",
		$sendFn: 0,
		send: "2:10"
	});
}, 1);
