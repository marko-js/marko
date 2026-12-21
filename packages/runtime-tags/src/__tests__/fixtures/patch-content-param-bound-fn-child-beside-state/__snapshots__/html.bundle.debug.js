// tags/counter.marko
const $template$2 = "<button class=call> </button>";
const $walks$2 = " D l";
const $setup$2 = [[], ["__tests__/tags/counter.marko/effect#0"]];
_shells({ "__tests__/tags/counter.marko": "__tests__/tags/counter.marko !__tests__/tags/counter.marko/effect#0; D ;<button class=call> </button>" });
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_fmt = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let indexOf = 0;
	_html(`<button class=call>${_text_mark($scope0_id, "#text/1", input.fmt(indexOf))}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/counter.marko/effect#0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/counter.marko/setup/fmt+indexOf#2", $fg__input_fmt && "fmt");
	_patch_let($scope0_id, "__tests__/tags/counter.marko/fill/indexOf#1", indexOf);
	_scope($scope0_id, {
		fmt: input.fmt,
		indexOf
	}, "__tests__/tags/counter.marko", 0, {
		fmt: "1:10",
		indexOf: "2:6"
	}) || $fg__input_fmt && _patch_write($scope0_id, "PatchMarkedWrite:fmt", input.fmt, !_server_guard($scope0_reason, 0));
});

// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;b%;<!><!><!>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 2));
	_dynamic_tag($scope0_id, "#text/0", input.content, { fmt: _bind_resume((value) => input.title + ":" + value, "__tests__/tags/wrap.marko/fn/$fmt#0", $scope0_id) }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/wrap.marko/setup/input_content+input_title#1", (($fg__input_content ? " input_content" : "") + ($fg__input_title ? " input_title" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_content: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 0) && input.content,
		input_title: input.title
	}, "__tests__/tags/wrap.marko", 0, {
		input_content: ["input.content"],
		input_title: ["input.title"]
	}) || $fg__input_content && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 1));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#0": [[
		[],
		[],
		["#childScope/0>", $setup$2]
	]],
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/0", 1);
	wrap_default({
		title: input.title,
		content: _content_resume("__tests__/template.marko/content#0", ({ fmt }) => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			counter_default({ fmt });
			_patch_child_end();
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "1:2");
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", 0);
}, 1);
