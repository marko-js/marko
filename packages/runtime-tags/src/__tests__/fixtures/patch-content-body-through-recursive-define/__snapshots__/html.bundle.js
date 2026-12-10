// template.marko
const $Tree_content2__walks = "b%c";
const $Tree_content2__template = "<!><!><!>";
_shells({
	a0: "a0",
	a3: "a3 a6",
	a: `a !a7;${((_w0) => `Db/${_w0}&l b`)($Tree_content2__walks)};${((_w0) => `<div>x${_w0}</div><button>inc</button>`)($Tree_content2__template)}`,
	a2: `a2;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Tree_content2__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tree_content2__template)}`,
	a4: "a4;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_depth = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $n__closures = /* @__PURE__ */ new Set();
	let n = 0;
	const Tree = { content: _content("a5", ({ depth, content }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason(), $uf__depth = _updates_from($scope2_reason, 1), $wi__depth__OR__content = _write_if($scope2_reason, 0), $ui__depth = _unfilled_if($scope2_reason, 1);
		_if(() => {
			if (depth) {
				const $scope3_id = _scope_id();
				_set_scope_reason($uf__depth << 1 | $uf__depth << 3);
				const $childScope = _peek_scope_id($scope3_id, "a", 1);
				Tree.content({
					depth: depth - 1,
					content: _content_resume("a0", () => {
						_scope_reason();
						const $scope4_id = _scope_id();
						_dynamic_tag($scope4_id, "a", content, {}, 2, 0, 0, 0, $scope2_reason, 2);
						$wi__depth__OR__content && _scope($scope4_id, { _: _scope_with_id($scope3_id) });
					}, $scope3_id)
				});
				_patch_child_end();
				_client_guard($scope2_reason, 1) && _patch_render($scope3_id, "a1");
				_scope($scope3_id, {
					_: $wi__depth__OR__content && _scope_with_id($scope2_id),
					a: _existing_scope($childScope)
				});
				return 0;
			} else {
				const $scope5_id = _scope_id();
				_dynamic_tag($scope5_id, "a", content, {}, 2, 0, 0, 0, $scope2_reason, 2);
				$wi__depth__OR__content && _scope($scope5_id, {});
				return 1;
			}
		}, $scope2_id, "a", 1, _write_guard($scope2_reason, 1), 1, 0, 0, ["a2", "a4"], $scope2_reason, 1);
		$wi__depth__OR__content && _scope($scope2_id, { e: _write_if($scope2_reason, 1) && $ui__depth && content }) || _filled_guard($scope2_reason, 2) && $ui__depth && _patch_write($scope2_id, "xe", content, 1);
	}, $scope0_id) };
	_html("<div>x");
	_set_scope_reason($uf__input_depth << 1 | $uf__input_depth << 3);
	const $childScope2 = _peek_scope_id($scope0_id, "a", 2);
	Tree.content({
		depth: input.depth,
		content: _content_resume("a3", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`${_text_mark($scope1_id, "a", n, 2)}!`);
			_subscribe($n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), "a6");
		}, $scope0_id)
	});
	_patch_child_end();
	_html(`</div><button>inc</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a7");
	_patch_let($scope0_id, "a8", n);
	_scope($scope0_id, {
		f: n,
		g: $n__closures,
		a: _existing_scope($childScope2)
	});
}, 1);
