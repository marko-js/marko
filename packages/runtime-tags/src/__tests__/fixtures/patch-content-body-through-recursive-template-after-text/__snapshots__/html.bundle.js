// tags/tree.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup$1 = [[]];
_shells({
	b1: "b1;b%;<!><!><!>",
	b: "b;b%;<!><!><!>",
	b4: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c")};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`],
	b5: "b5;b%;<!><!><!>"
});
const $content = (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 2), $wg__input_content = _write_guard($scope0_reason, 2), $wi__input_depth__OR__input_content = _write_if($scope0_reason, 0), $uf__input_depth = _updates_from($scope0_reason, 1), $ui__input_depth = _unfilled_if($scope0_reason, 1), $cg__input_depth = _client_guard($scope0_reason, 1), $fg__input_content = _filled_guard($scope0_reason, 2), $wi__input_content = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_content__closures = /* @__PURE__ */ new Set();
	_if(() => {
		if (input.depth) {
			const $scope1_id = _scope_id();
			_set_scope_reason($uf__input_depth << 1 | $uf__input_depth << 3);
			const $childScope = _peek_scope_id($scope1_id, "a", 1);
			$content({
				depth: input.depth - 1,
				content: _content_resume("b1", () => {
					_scope_reason();
					const $scope2_id = _scope_id();
					_dynamic_tag($scope2_id, "a", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 2);
					$cg__input_content && _patch_render($scope2_id, "b0");
					$wi__input_depth__OR__input_content && _subscribe(_unfilled_if($scope0_reason, 2) && $input_content__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_content && "b0", $wg__input_content);
					$wg__input_content || $wi__input_depth__OR__input_content && _resume_branch($scope2_id);
				}, $scope1_id)
			});
			_patch_child_end();
			$cg__input_depth && _patch_render($scope1_id, "b2");
			_scope($scope1_id, {
				_: $wi__input_depth__OR__input_content && _scope_with_id($scope0_id),
				a: _existing_scope($childScope)
			});
			return 0;
		} else {
			const $scope3_id = _scope_id();
			_dynamic_tag($scope3_id, "a", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 2);
			$cg__input_content && _patch_render($scope3_id, "b3");
			$wi__input_depth__OR__input_content && _scope($scope3_id, { _: $wi__input_content && _scope_with_id($scope0_id) });
			return 1;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["b4", "b5"], $scope0_reason, 1);
	$fg__input_content && $cg__input_depth && _patch_render($scope0_id, "b3", "e");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_depth || _unfilled_if($scope0_reason, 2)) && input.content,
		g: $wi__input_content && $input_content__closures
	}) || $fg__input_content && $ui__input_depth && _patch_write($scope0_id, "xe", input.content, !_server_guard($scope0_reason, 2)) && $cg__input_depth && _patch_subscribers($scope0_id, "b6", "e");
};
var tree_default = _template("b", $content);

// template.marko
const $setup = [
	[],
	["a2"],
	["a>", $setup$1]
];
_shells({
	a1: "a1 a0;%;<!>!",
	a: [$setup, `;${((_w0) => `Db/${_w0}&l b`)("b%c")};${((_w0) => `<div>x${_w0}</div><button>inc</button>`)($template)}`]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 0;
	_html("<div>x");
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	tree_default({
		depth: 2,
		content: _content("a1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`${_text_mark($scope1_id, "a", n, 2)}!`);
			_subscribe($n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a0");
		}, $scope0_id, 0)
	});
	_patch_child_end();
	_html(`</div><button>inc</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", n);
	_scope($scope0_id, {
		c: n,
		d: $n__closures,
		a: _existing_scope($childScope)
	});
}, 1);
