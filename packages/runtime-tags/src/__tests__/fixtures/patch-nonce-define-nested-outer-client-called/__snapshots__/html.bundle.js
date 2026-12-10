// template.marko
_shells({ a: "a !a3; b%bD ;<button>toggle</button><!><span> </span>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0), $wg__input_label = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_content("a2", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const Inner = { content: _content("a0", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_html(`<script${_attr_nonce()}>window.fromInner = (window.fromInner || 0) + 1<\/script><p>${_text_mark($scope2_id, "b", input.label, $wg__input_label, $scope0_reason, 0)}</p>`);
			$cg__input_label && _patch_render($scope2_id, "a1");
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_label && "a1", $wg__input_label);
			$wg__input_label || _resume_branch($scope2_id);
		}, $scope1_id) };
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		Inner.content({});
		_patch_child_end();
		_scope($scope1_id, {
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, $scope0_id);
	let open = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {}, $scope0_id, "b");
	_html(`<span>${_text_mark($scope0_id, "c", input.label, $wg__input_label, $scope0_reason, 0)}</span>`);
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a5", open);
	_scope($scope0_id, {
		f: input.label,
		g: open,
		h: _write_if($scope0_reason, 0) && $input_label__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a4", "f");
}, 1);
