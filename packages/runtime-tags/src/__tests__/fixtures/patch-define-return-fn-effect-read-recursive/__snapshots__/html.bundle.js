// template.marko
const $Tree_content__walks = "b%c";
const $Tree_content__template = "<!><!><!>";
_shells({
	a: `a a>;${((_w0) => `b/${_w0}&b`)($Tree_content__walks)};${((_w0) => `<output id=out></output>${_w0}<!>`)($Tree_content__template)}`,
	a4: `a4 >>a>;${/*@__PURE__*/ ((_w0) => `b0${_w0}& b b`)($Tree_content__walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=call>call</button><pre></pre>`)($Tree_content__template)}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_childLabel = _updates_from($scope0_reason, 0), $cg__input_childLabel = _client_guard($scope0_reason, 0), $wi__input_childLabel = _write_if($scope0_reason, 0), $uf__input_label = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_childLabel__closures = /* @__PURE__ */ new Set();
	_html("<output id=out></output>");
	const Tree = { content: _content("a5", ({ depth, label }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $fg__depth = _filled_guard($scope1_reason, 1), $fg__label = _filled_guard($scope1_reason, 2);
		$fg__depth && _patch_write($scope1_id, "xd", depth, 1);
		$fg__label && _patch_write($scope1_id, "xe", label, !_server_guard($scope1_reason, 2));
		const $return = _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + label + depth;
		}, "a0", $scope1_id);
		_if(() => {
			if (depth) {
				const $scope2_id = _scope_id();
				_set_scope_reason($uf__input_childLabel << 1 | $uf__input_childLabel << 5);
				const $childScope = _peek_scope_id($scope2_id, "a", 0, _unfilled_if($uf__input_childLabel << 1, 0) && 1, $scope0_id);
				let fn = Tree.content({
					depth: depth - 1,
					label: input.childLabel
				});
				_filled_guard($uf__input_childLabel << 1, 0) && _patch_write($scope2_id, "xe", fn, !_server_guard($uf__input_childLabel << 1, 0));
				_unfilled_if($uf__input_childLabel << 1, 0) && _var($scope2_id, "b", $childScope, "a1");
				_patch_child_end($childScope, $scope0_id);
				_html(`<button class=call>call</button>${_el_mark($scope2_id, "c")}<pre></pre>${_el_mark($scope2_id, "d")}`);
				_script($scope2_id, "a2", 1, _filled_guard($uf__input_childLabel << 1, 0) && ($cg__input_childLabel ? 2 : 1));
				$cg__input_childLabel && _patch_render($scope2_id, "a3");
				_subscribe(_unfilled_if($scope0_reason, 0) && $input_childLabel__closures, _scope($scope2_id, {
					e: fn,
					_: $wi__input_childLabel && _scope_with_id($scope1_id),
					a: _existing_scope($childScope)
				}), $cg__input_childLabel && "a3");
				return 0;
			}
		}, $scope1_id, "a", 1, 0, 1, 0, 0, ["a4"], $scope1_reason, 1);
		_patch_render($scope1_id, "a6", (($fg__depth ? " d" : "") + ($fg__label ? " e" : "")).slice(1), $scope1_reason, 0);
		_scope($scope1_id, {
			d: depth,
			e: label,
			_: $wi__input_childLabel && _scope_with_id($scope0_id)
		});
		return $return;
	}, $scope0_id) };
	_set_scope_reason($uf__input_label << 1 | $uf__input_label << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "a", 1);
	Tree.content({
		depth: 1,
		label: input.label
	});
	_patch_child_end();
	_scope($scope0_id, {
		f: $wi__input_childLabel && $input_childLabel__closures,
		a: _existing_scope($childScope2)
	});
}, 1);
