// tags/fwd.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/fwd.marko/content#2": "__tests__/tags/fwd.marko/content#2;D%;<div class=wrap><!></div>",
	"__tests__/tags/fwd.marko/content#0": "__tests__/tags/fwd.marko/content#0;b%;<!><!><!>",
	"__tests__/tags/fwd.marko": "__tests__/tags/fwd.marko;b%;<!><!><!>"
});
var fwd_default = _template("__tests__/tags/fwd.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 0), $wg__input_content = _write_guard($scope0_reason, 0), $wi__input_content = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_content__closures = new Set();
	const $global$1 = $global();
	const Wrap = { content: _content_resume("__tests__/tags/fwd.marko/content#2", ({ content }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html("<div class=wrap>");
		_dynamic_tag($scope2_id, "#text/0", content, {}, 2, 0, 0, _write_guard($scope2_reason, 0));
		_html("</div>");
		_write_if($scope2_reason, 0) && _scope($scope2_id, {}, "__tests__/tags/fwd.marko", "1:2");
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "#text/0", $global$1.p ? "p" : Wrap, {}, 18, _content_resume("__tests__/tags/fwd.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_dynamic_tag($scope1_id, "#text/0", input.content, {}, 10, 0, 0, $wg__input_content, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/tags/fwd.marko/subscribe/input_content#1", $cg__input_content);
		$wi__input_content && _subscribe(_unfilled_if($scope0_reason, 0) && $input_content__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/fwd.marko", "4:4"), $cg__input_content && "__tests__/tags/fwd.marko/subscribe/input_content#1", $wg__input_content);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content) && _patch_subscribers($scope0_id, "__tests__/tags/fwd.marko/subscribers/input_content#4", "input_content"), { input_content: input.content })]), 0, $scope0_page);
	_fill_global_subscribe("__tests__/tags/fwd.marko/global/$global_p#3", $scope0_id);
	_unfilled_if() && _patch_write($scope0_id, "PatchWrite:Wrap", Wrap, 1);
	_scope($scope0_id, {
		input_content: $scope0_page && (_unfilled_if($scope0_reason, 0) || _unfilled_if()) && input.content,
		Wrap: _unfilled_if() && Wrap,
		"ClosureScopes:input_content/6": $wi__input_content && $input_content__closures
	}, "__tests__/tags/fwd.marko", 0, {
		input_content: ["input.content"],
		Wrap: "1:9"
	}) || _filled_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/tags/fwd.marko/subscribers/input_content#4", "input_content");
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)("b%c");
const $setup = [
	["__tests__/template.marko/setup/A+B+which#4"],
	["__tests__/template.marko/effect#0"],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2",
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}& b`)("b%c")};${((_w0) => `<!>${_w0}<button class=toggle>toggle</button>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const A = { content: _content_resume("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html("<em>a</em>");
	}, $scope0_id) };
	const B = { content: _content_resume("__tests__/template.marko/content#2", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html("<em>b</em>");
	}, $scope0_id) };
	let which = true;
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	fwd_default({ content: which ? A : B });
	_patch_child_end();
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_write($scope0_id, "PatchWrite:A", A, 1);
	_patch_write($scope0_id, "PatchWrite:B", B, 1);
	_patch_let($scope0_id, "__tests__/template.marko/fill/which#3", which);
	_scope($scope0_id, {
		A,
		B,
		which,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		A: "1:9",
		B: "2:9",
		which: "3:6"
	});
}, 1);
