// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "#text/0", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`<p>${_escape(boom("x"))}</p>`);
			}, void 0, (err) => {
				const $scope3_reason = _scope_reason();
				const $scope3_id = _scope_id(), $scope3_page = _page_render();
				const unit = "km";
				_html(`<em>${_text_mark($scope3_id, "#text/0", $global$1.brand + unit, $scope3_page)}</em>`);
				_fill_global_subscribe("__tests__/template.marko/global/$global_brand#4", $scope3_id, 1);
				_scope($scope3_id, { unit }, "__tests__/template.marko", "8:6", { unit: "9:14" });
			}, 0, "__tests__/template.marko/content#1", "__tests__/template.marko/shell#3");
			_scope($scope1_id, {}, "__tests__/template.marko", "5:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#2", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "4:6" });
}, 1);
