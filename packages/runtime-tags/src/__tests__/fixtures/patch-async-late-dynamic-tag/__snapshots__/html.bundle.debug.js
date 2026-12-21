// tags/frame.marko
const $template$1 = "<section></section>";
const $walks$1 = " b";
const $setup$1 = [[]];
_shells({ "__tests__/tags/frame.marko": "__tests__/tags/frame.marko !; ;<section></section>" });
var frame_default = _template("__tests__/tags/frame.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let open = true;
	_html("<section>");
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_dynamic_tag($scope1_id, "#text/0", input.content, {}, 0, 0, 0, _write_guard($scope0_reason, 0));
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/tags/frame.marko/setup/input_content#1");
			_scope($scope1_id, {}, "__tests__/tags/frame.marko", "2:11");
			return 0;
		}
	}, $scope0_id, "#section/0", 1, 1, 1, "</section>");
	$fg__input_content && _patch_render($scope0_id, "__tests__/tags/frame.marko/setup/input_content#1", "input_content");
	_patch_let($scope0_id, "__tests__/tags/frame.marko/fill/open#0", open);
	_scope($scope0_id, { input_content: input.content }, "__tests__/tags/frame.marko", 0, { input_content: ["input.content"] }) || $fg__input_content && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 0));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<main><!>${_w0}<button>interactive</button></main>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D%b/${_w0}& l`)(" b");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/1>", $setup$1]
];
_shells({
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7;D ;<em> </em>",
	"__tests__/template.marko/content#1": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko/shell#7"]]]],
	"__tests__/template.marko": [$setup, `;${((_w0) => `D%b/${_w0}& l`)(" b")};${((_w0) => `<main><!>${_w0}<button>interactive</button></main>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_as__OR__input_p = _write_if($scope0_reason, 0), $wg__input_q = _write_guard($scope0_reason, 3), $wi__input_q = _write_if($scope0_reason, 3), $ui__input_as = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_p__closures = new Set();
	const $input_q__closures = new Set();
	_html("<main>");
	_dynamic_tag($scope0_id, "#text/0", input.as, { class: "box" }, 1, _content_resume("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_await($scope1_id, "#text/0", input.p, (v) => {
			const $scope3_id = _scope_id();
			_html(`<em>${_text_mark($scope3_id, "#text/0", v, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</em>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "3:6");
		}, 1, 0, 0, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_p#2", 1);
		$wi__input_as__OR__input_p && _subscribe(_unfilled_if($scope0_reason, 2) && $input_p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:6"), _client_guard($scope0_reason, 2) && "__tests__/template.marko/subscribe/input_p#2", 0);
		$wi__input_as__OR__input_p && _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_p", input.p) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_p#5", "input_p"), { input_p: input.p })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 1);
	frame_default({ content: _content_resume("__tests__/template.marko/content#3", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "#text/0", input.q, (w) => {
			const $scope4_id = _scope_id();
			_html(`<b>${_text_mark($scope4_id, "#text/0", w, $wg__input_q)}</b>`);
			$wi__input_q && _scope($scope4_id, {}, "__tests__/template.marko", "6:6");
		}, $wg__input_q, 1, 0, $scope0_reason, 3);
		_client_guard($scope0_reason, 3) && _patch_render($scope2_id, "__tests__/template.marko/subscribe/input_q#4");
		_subscribe($wi__input_q && $input_q__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:4"), "__tests__/template.marko/subscribe/input_q#4", 0);
		$wg__input_q && _resume_branch($scope2_id);
	}, $scope0_id) });
	_patch_child_end();
	_html(`<button>interactive</button>${_el_mark($scope0_id, "#button/2")}</main>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		input_p: _write_if($scope0_reason, 1) && ($ui__input_as || _unfilled_if($scope0_reason, 2)) && input.p,
		input_q: input.q,
		"ClosureScopes:input_p/8": _write_if($scope0_reason, 2) && $input_p__closures,
		"ClosureScopes:input_q/9": $wi__input_q && $input_q__closures,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_p: ["input.p"],
		input_q: ["input.q"]
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_as && _patch_write($scope0_id, "PatchMarkedWrite:input_p", input.p, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_p#5", "input_p"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_q", input.q, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_q#6", "input_q"));
}, 1);
