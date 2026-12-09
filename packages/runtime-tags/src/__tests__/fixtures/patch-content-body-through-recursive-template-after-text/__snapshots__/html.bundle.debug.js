// tags/tree.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/tree.marko_2*content": "__tests__/tags/tree.marko_2*content;b%;<!><!><!>",
	"__tests__/tags/tree.marko": "__tests__/tags/tree.marko;b%;<!><!><!>",
	"__tests__/tags/tree.marko_1*shell": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1)}`],
	"__tests__/tags/tree.marko_3*shell": "__tests__/tags/tree.marko_3*shell;b%;<!><!><!>"
});
const $content = (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 2), $wg__input_content = _write_guard($scope0_reason, 2), $wi__input_depth__OR__input_content = _write_if($scope0_reason, 0), $uf__input_depth = _updates_from($scope0_reason, 1), $ui__input_depth = _unfilled_if($scope0_reason, 1), $cg__input_depth = _client_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2), $wi__input_content = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_content__closures = new Set();
	_if(() => {
		if (input.depth) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_depth << 1 | $uf__input_depth << 3);
			const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 1);
			$content({
				depth: input.depth - 1,
				content: _content_resume("__tests__/tags/tree.marko_2*content", () => {
					const $scope2_reason = _scope_reason();
					const $scope2_id = _scope_id();
					_dynamic_tag($scope2_id, "#text/0", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 2);
					$cg__input_content && _patch_render($scope2_id, "__tests__/tags/tree.marko_2_input_content#0:4/subscribe");
					$wi__input_depth__OR__input_content && _subscribe(_unfilled_if($scope0_reason, 2) && $input_content__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/tree.marko", "2:4"), $cg__input_content && "__tests__/tags/tree.marko_2_input_content#0:4/subscribe", $wg__input_content);
					$wg__input_content || $wi__input_depth__OR__input_content && _resume_branch($scope2_id);
				}, $scope1_id)
			});
			_patch_child_end();
			$cg__input_depth && _patch_render($scope1_id, "__tests__/tags/tree.marko_1_input_depth#0:3/setup");
			_scope($scope1_id, {
				_: $wi__input_depth__OR__input_content && _scope_with_id($scope0_id),
				"#childScope/0": _existing_scope($childScope)
			}, "__tests__/tags/tree.marko", "1:2");
			return 0;
		} else {
			const $scope3_id = _scope_id();
			_dynamic_tag($scope3_id, "#text/0", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 2);
			$cg__input_content && _patch_render($scope3_id, "__tests__/tags/tree.marko_3_input_content#0:4/setup");
			$wi__input_depth__OR__input_content && _scope($scope3_id, { _: $wi__input_content && _scope_with_id($scope0_id) }, "__tests__/tags/tree.marko", "6:2");
			return 1;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/tags/tree.marko_1*shell", "__tests__/tags/tree.marko_3*shell"], $scope0_reason, 1);
	$fg__input_content && $cg__input_depth && _patch_render($scope0_id, "__tests__/tags/tree.marko_3_input_content#0:4/setup", "input_content");
	_scope($scope0_id, {
		input_content: _write_if($scope0_reason, 1) && ($ui__input_depth || _unfilled_if($scope0_reason, 2)) && input.content,
		"ClosureScopes:input_content/6": $wi__input_content && $input_content__closures
	}, "__tests__/tags/tree.marko", 0, { input_content: ["input.content"] }) || $fg__input_content && $ui__input_depth && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 2)) && $cg__input_depth && _patch_subscribers($scope0_id, "__tests__/tags/tree.marko_0_input_content#4/subscribers", "input_content");
};
var tree_default = _template("__tests__/tags/tree.marko", $content);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<div>x${_w0}</div><button>inc</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `Db/${_w0}&l b`)("b%c");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content __tests__/template.marko_1_n#0:2/subscribe;%;<!>!",
	"__tests__/template.marko": [$setup, `;${((_w0) => `Db/${_w0}&l b`)("b%c")};${((_w0) => `<div>x${_w0}</div><button>inc</button>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $n__closures = new Set();
	let n = 0;
	_html("<div>x");
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	tree_default({
		depth: 2,
		content: _content("__tests__/template.marko_1*content", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`${_text_mark($scope1_id, "#text/0", n, 2)}!`);
			_subscribe($n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:8"), "__tests__/template.marko_1_n#0:2/subscribe");
		}, $scope0_id, 0)
	});
	_patch_child_end();
	_html(`</div><button>inc</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_n#2/fill", n);
	_scope($scope0_id, {
		n,
		"ClosureScopes:n/3": $n__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
