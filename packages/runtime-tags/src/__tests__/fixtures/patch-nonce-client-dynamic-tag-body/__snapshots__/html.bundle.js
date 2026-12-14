// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a4: "a4 !a2; b%;<button>swap</button><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 1), $sg__input_label = _server_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			let tag = "div";
			_html(`<button>swap</button>${_el_mark($scope1_id, "a")}`);
			_dynamic_tag($scope1_id, "b", tag, {}, 0, _content_resume("a0", () => {
				const $scope2_id = _scope_id();
				_scope_reason();
				_html(`<script${_attr_nonce()}>window.fromTag = (window.fromTag || 0) + 1<\/script><p>${_text_mark($scope2_id, "b", input.label, $wg__input_label)}</p>`);
				_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "a1");
				_subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a1", $wg__input_label);
			}, $scope1_id));
			_script($scope1_id, "a2");
			_patch_let($scope1_id, "a3", tag);
			_scope($scope1_id, {
				c: tag,
				_: _scope_with_id($scope0_id)
			});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a4"], $scope0_reason, 0);
	_scope($scope0_id, {
		e: (!$sg__input_label || _unfilled_if($scope0_reason, 0) || $input_label__closures) && input.label,
		f: $wi__input_label && $input_label__closures
	}) || _filled_guard($scope0_reason, 1) && (!$sg__input_label || _unfilled_if($scope0_reason, 0) || $input_label__closures) && _patch_write($scope0_id, "xe", input.label, !$sg__input_label) && _patch_subscribers($scope0_id, "a5", "e");
}, 1);
