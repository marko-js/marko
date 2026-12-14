// template.marko
function boom(msg) {
	throw new Error(msg);
}
_shells({ a: "a !a3;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let open = true;
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_try($scope1_id, "a", () => {
				_scope_reason();
				_scope_id();
				_html(`<p>${_escape(boom("x"))}</p>`);
			}, void 0, (err) => {
				_scope_reason();
				const $scope3_id = _scope_id(), $scope3_page = _page_render();
				const unit = "km";
				_html(`<em>${_text_mark($scope3_id, "a", $global$1.brand + unit, $scope3_page)}</em>`);
				_fill_global_subscribe("a0", $scope3_id, 1);
				_scope($scope3_id, { b: unit });
			}, 0, "a1", "a2");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a4", open);
	_scope($scope0_id, { c: open });
}, 1);
