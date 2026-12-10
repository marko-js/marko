// template.marko
_shells({
	a: "a !a2;E l%b Db%;<main><h1> </h1><!><button>Count <!></button></main>",
	a1: "a1;D ;<aside class=\"promo banner\"> </aside>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promo = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<main><h1>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h1>`);
	_if(() => {
		if (input.promo) {
			const $scope1_id = _scope_id();
			_html(`<aside class="promo banner">${_text_mark($scope1_id, "a", input.promo, $wg__input_promo, $scope0_reason, 1)}</aside>`);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a0");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, $wg__input_promo, 1, 0, 0, ["a1"], $scope0_reason, 1);
	_html(`<button>Count ${_text_mark($scope0_id, "d", count, 2)}</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", count);
	_scope($scope0_id, { i: count });
}, 1);
