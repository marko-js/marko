// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !;b%;<output id=out></output><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 1), $fg__input_tag = _filled_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	let count = 0;
	const inc = _resume_scoped(() => {
		count++;
		document.getElementById("out").textContent = "v:" + count;
	}, "__tests__/template.marko_0/inc", $scope0_id);
	_html("<output id=out></output>");
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.tag, { onClick: inc }, 0, _content_resume("__tests__/template.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(_text_mark($scope1_id, "#text/0", input.title, $wg__input_title * 2));
		_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/template.marko_1_input_title#0:4/subscribe");
		_subscribe($wi__input_title && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:4"), "__tests__/template.marko_1_input_title#0:4/subscribe", $wg__input_title);
	}, $scope0_id));
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_0_input_tag#3_inc#6/setup", $fg__input_tag && "input_tag");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#5/fill", count);
	_scope($scope0_id, {
		input_tag: input.tag,
		input_title: input.title,
		count,
		inc: _write_if($scope0_reason, 0) && inc,
		"ClosureScopes:input_title/8": $wi__input_title && $input_title__closures
	}, "__tests__/template.marko", 0, {
		input_tag: ["input.tag"],
		input_title: ["input.title"],
		count: "2:6",
		inc: "3:8"
	}) || ($fg__input_tag && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 0)), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_title#4/subscribers", "input_title"));
}, 1);
