// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = " b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": "__tests__/template.marko; b%;<output id=out></output><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on__OR__input_title = _unfilled_if($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html(`<output id=out></output>${_el_mark($scope0_id, "#output/0")}`);
	const Show = { content: _content_resume("__tests__/template.marko_1*content", ({ fn, title }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_patch_write($scope1_id, "PatchMarkedWrite:fn", fn);
		_patch_write($scope1_id, "PatchMarkedWrite:title", title);
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "#button/0")}<pre></pre>${_el_mark($scope1_id, "#pre/1")}`);
		_script($scope1_id, "__tests__/template.marko_1_fn#4_title#5", 1, 1);
		_scope($scope1_id, {
			fn,
			title
		}, "__tests__/template.marko", "2:2", {
			fn: "2:16",
			title: "2:20"
		});
	}, $scope0_id) };
	const f = _resume_scoped(() => {
		((out) => out())(_el_read_error).textContent = "v";
	}, "__tests__/template.marko_0/f", $scope0_id);
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 0) ? 0 : input.on ? Show : null, {
		fn: f,
		title: input.title
	}, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	$ui__input_on__OR__input_title && _patch_write($scope0_id, "PatchWrite:Show", Show, 1);
	$ui__input_on__OR__input_title && _patch_write($scope0_id, "PatchWrite:f", f, 1);
	_patch_render($scope0_id, "__tests__/template.marko_0_input_on#4_input_title#5_Show#6_f#7/setup", (($fg__input_on ? " input_on" : "") + ($fg__input_title ? " input_title" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_on: _write_if($scope0_reason, 2) && $ui__input_on__OR__input_title && input.on,
		input_title: _write_if($scope0_reason, 1) && $ui__input_on__OR__input_title && input.title,
		Show: $ui__input_on__OR__input_title && Show,
		f: $ui__input_on__OR__input_title && f
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		input_title: ["input.title"],
		Show: "2:9",
		f: "11:8"
	}) || ($fg__input_on && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 1)), $fg__input_title && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 2)));
}, 1);
