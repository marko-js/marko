// template.marko
const $template = "<main><div></div><section></section><button> </button></main>";
const $walks = "D b b D m";
const $setup = [[], [
	"__tests__/template.marko/effect#0",
	"__tests__/template.marko/effect/input_attrs+extra#1",
	"__tests__/template.marko/effect/input_attrs#2"
]];
_shells({
	"__tests__/template.marko/content#3": "__tests__/template.marko/content#3",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0 __tests__/template.marko/effect/input_attrs+extra#1 __tests__/template.marko/effect/input_attrs#2;D b b D ;<main><div></div><section></section><button> </button></main>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0), $wg__input_title = _write_guard($scope0_reason, 0), $ui__input_attrs = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	let count = 0;
	const extra = { content: _content_resume("__tests__/template.marko/content#3", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.title, $wg__input_title, $scope0_reason, 0)}</em>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_title#4", $cg__input_title);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_title__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2"), $cg__input_title && "__tests__/template.marko/subscribe/input_title#4", $wg__input_title);
		$wg__input_title || _resume_branch($scope1_id);
	}, $scope0_id) };
	_html(`<main><div${_attrs(input.attrs, "#div/0", $scope0_id, "div", 0, $scope0_reason, 1)}>`);
	_attr_content("#div/0", $scope0_id, extra, 0, 1, 0, 0);
	_html(`</div>${_el_mark($scope0_id, "#div/0")}<section`);
	_attrs_content({
		...input.attrs,
		content: extra
	}, "#section/1", $scope0_id, "section", 1, 1, 0, $scope0_reason, 1);
	_html(`</section>${_el_mark($scope0_id, "#section/1")}<button>${_text_mark($scope0_id, "#text/3", count)}</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_script($scope0_id, "__tests__/template.marko/effect/input_attrs+extra#1");
	_script($scope0_id, "__tests__/template.marko/effect/input_attrs#2");
	$ui__input_attrs && _patch_write($scope0_id, "PatchWrite:extra", extra, 1);
	_client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_attrs+extra#6");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#5", count);
	_scope($scope0_id, {
		input_title: input.title,
		count,
		extra: $ui__input_attrs && extra,
		"ClosureScopes:input_title/11": _write_if($scope0_reason, 0) && $input_title__closures
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		count: "1:6",
		extra: "2:9",
		"EventAttributes:#div/0": ["...input.attrs", "6:11"],
		"EventAttributes:#section/1": ["...{ ...input.attrs, content: extra }", "7:15"]
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_title#7", "input_title");
}, 1);
