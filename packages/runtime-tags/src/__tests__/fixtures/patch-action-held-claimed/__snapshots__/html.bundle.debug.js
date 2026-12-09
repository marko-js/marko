// template.marko
const $template = "<a href=/next> </a><p> </p>";
const $walks = " D lD l";
const $setup = [[], ["__tests__/template.marko_0_send#10"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0_send#10; D lD ;<a href=/next> </a><p> </p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let msg = input.msg;
	const $sendFn = _resume_scoped(function() {
		msg = "";
	}, "__tests__/template.marko_0/sendFn2", $scope0_id);
	let [send, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#9/action");
	_html(`<a href=/next>${_text_mark($scope0_id, "#text/1", pending ? "sending" : "send", 1, 0, 0)}</a>${_el_mark($scope0_id, "#a/0")}<p>${_text_mark($scope0_id, "#text/2", msg)}</p>`);
	_script($scope0_id, "__tests__/template.marko_0_send#10");
	_patch_write($scope0_id, "PatchWrite:$sendFn", $sendFn, 1);
	_patch_write($scope0_id, "PatchWrite:send", send, 1);
	_patch_let($scope0_id, "__tests__/template.marko_0_msg#6/fill", msg, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		msg,
		$sendFn,
		send
	}, "__tests__/template.marko", 0, {
		msg: "1:8",
		$sendFn: 0,
		send: "2:10"
	});
}, 1);
