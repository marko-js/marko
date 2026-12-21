// template.marko
const $template = "<!><!><p> </p>";
const $walks = "b%bD l";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": "__tests__/template.marko;b%bD ;<!><!><p> </p>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_tag__OR__input_title = _unfilled_if($scope0_reason, 0), $fg__input_tag = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 2));
	const Show = { content: _content_resume("__tests__/template.marko/content#1", ({ fn }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_patch_write($scope1_id, "PatchMarkedWrite:fn", fn);
		_html(`<button>call</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect/fn#2", 1, 1);
		_scope($scope1_id, { fn }, "__tests__/template.marko", "1:2", { fn: "1:16" });
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.tag, {
		view: Show,
		fn: _bind_resume(() => {
			document.title = input.title;
		}, "__tests__/template.marko/fn/$fn#0", $scope0_id)
	}, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	_html(`<p>${_text_mark($scope0_id, "#text/1", input.title, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</p>`);
	$ui__input_tag__OR__input_title && _patch_write($scope0_id, "PatchWrite:Show", Show, 1);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_tag+input_title+Show#3", (($fg__input_tag ? " input_tag" : "") + ($fg__input_title ? " input_title" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_tag: _write_if($scope0_reason, 2) && $ui__input_tag__OR__input_title && input.tag,
		input_title: input.title,
		Show: $ui__input_tag__OR__input_title && Show
	}, "__tests__/template.marko", 0, {
		input_tag: ["input.tag"],
		input_title: ["input.title"],
		Show: "1:9"
	}) || $fg__input_tag && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 1));
}, 1);
