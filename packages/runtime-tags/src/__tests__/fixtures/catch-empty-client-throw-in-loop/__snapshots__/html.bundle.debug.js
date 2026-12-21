// template.marko
function boom() {
	throw new Error("boom");
}
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_items = _write_if($scope0_reason, 0), $wg__input_items = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		const $for_content__item__closures = new Set();
		_try($scope1_id, "#text/0", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			let failed = false;
			_html(`<button>${_text_mark($scope2_id, "#text/1", failed ? boom() : item)}</button>${_el_mark($scope2_id, "#button/0")}`);
			_script($scope2_id, "__tests__/template.marko/effect#0");
			_subscribe($wi__input_items && $for_content__item__closures, _scope($scope2_id, {
				failed: $wi__input_items && failed,
				_: _scope_with_id($scope1_id)
			}, "__tests__/template.marko", "5:4", { failed: "6:10" }), "__tests__/template.marko/subscribe/item#1");
		}, void 0, 1);
		_scope($scope1_id, {
			item,
			"ClosureScopes:item/3": $wi__input_items && $for_content__item__closures
		}, "__tests__/template.marko", "4:2", { item: "4:6" });
	}, 0, $scope0_id, "#text/0", $wg__input_items, $wg__input_items);
	$wi__input_items && _scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
