// template.marko
_shells({
	a: "a !a4;E l%b ;<main><h1> </h1><!><button>+</button></main>",
	a2: "a2;b%;<p>promo</p><!><!>",
	a1: "a1 a0;Db%;<span>Seen <!></span>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_outer = _unfilled_if($scope0_reason, 1), $fg__input_inner = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_if(() => {
		if (input.outer) {
			const $scope1_id = _scope_id();
			_html("<p>promo</p>");
			_if(() => {
				if (input.inner) {
					const $scope2_id = _scope_id();
					_html(`<span>Seen ${_text_mark($scope2_id, "a", count, 2)}</span>`);
					_subscribe($count__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a0");
					return 0;
				}
			}, $scope1_id, "a", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["a1"], $scope0_reason, 2);
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "a3");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a2"], $scope0_reason, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a4");
	$fg__input_inner && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "a3", "h");
	_patch_let($scope0_id, "a5", count);
	_scope($scope0_id, {
		h: _write_if($scope0_reason, 1) && ($ui__input_outer || _unfilled_if($scope0_reason, 2)) && input.inner,
		i: count,
		k: $count__closures
	}) || $fg__input_inner && $ui__input_outer && _patch_write($scope0_id, "xh", input.inner, !_server_guard($scope0_reason, 2));
}, 1);
