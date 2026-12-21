// tags/inner.marko
const $template$3 = "<!><!><!>";
const $walks$3 = "b%c";
const $setup$3 = [[]];
_shells({ "__tests__/tags/inner.marko": "__tests__/tags/inner.marko;b%;<!><!><!>" });
var inner_default = _template("__tests__/tags/inner.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_content__OR__input_fn = _unfilled_if($scope0_reason, 0), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_fn = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", input.content, { held: input.fn }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/inner.marko/setup/input_content+input_fn#0", (($fg__input_content ? " input_content" : "") + ($fg__input_fn ? " input_fn" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_content: _write_if($scope0_reason, 2) && $ui__input_content__OR__input_fn && input.content,
		input_fn: _write_if($scope0_reason, 1) && $ui__input_content__OR__input_fn && input.fn
	}, "__tests__/tags/inner.marko", 0, {
		input_content: ["input.content"],
		input_fn: ["input.fn"]
	}) || ($fg__input_content && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 1)), $fg__input_fn && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_fn", input.fn, !_server_guard($scope0_reason, 2)));
});

// tags/mid.marko
const $template$2 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$3);
const $walks$2 = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup$2 = [
	[],
	[],
	["#childScope/0>", $setup$3]
];
_shells({
	"__tests__/tags/mid.marko/content#0": "__tests__/tags/mid.marko/content#0",
	"__tests__/tags/mid.marko": [$setup$2, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$3)}`]
});
var mid_default = _template("__tests__/tags/mid.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_fn = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_fn << 1 | $uf__input_fn << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	inner_default({
		fn: input.fn,
		content: _content_resume("__tests__/tags/mid.marko/content#0", ({ held }) => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_patch_write($scope1_id, "PatchMarkedWrite:held", held);
			_html(`<button class=call>call</button>${_el_mark($scope1_id, "#button/0")}`);
			_script($scope1_id, "__tests__/tags/mid.marko/effect/held#1", 1, 1);
			_scope($scope1_id, { held }, "__tests__/tags/mid.marko", "1:2", { held: "1:10" });
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/tags/mid.marko", 0);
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
	_dynamic_tag($scope0_id, "#text/0", input.content, { fn: _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "__tests__/tags/wrap.marko/fn/$fn#0", $scope0_id) }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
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
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($template$1);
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
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<output id=out></output>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/0", 1);
	wrap_default({
		title: input.title,
		content: _content_resume("__tests__/template.marko/content#0", ({ fn }) => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
			mid_default({ fn });
			_patch_child_end();
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "2:2");
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope2) }, "__tests__/template.marko", 0);
}, 1);
