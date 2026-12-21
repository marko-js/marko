// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;D%;<div><!></div>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			const unit = "km";
			_set_scope_reason(0);
			_patch_child(0, "#childScope/0");
			wrap_default({ content: _content("__tests__/template.marko/content#1", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id(), $scope2_page = _page_render();
				_if(() => {
					if ($global$1.brand === "q") {
						const $scope3_id = _scope_id();
						_html(`<em>${_escape("q" + unit)}</em>`);
						_scope($scope3_id, {}, "__tests__/template.marko", "5:6");
						return 0;
					} else {
						const $scope4_id = _scope_id();
						_html(`<em>${_escape("other " + unit)}</em>`);
						_scope($scope4_id, {}, "__tests__/template.marko", "6:6");
						return 1;
					}
				}, $scope2_id, "#text/0", $scope2_page, $scope2_page, 0, 0, 1);
				_fill_global_subscribe("__tests__/template.marko/global/$global_brand#3", $scope2_id, 1);
				_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:4");
			}, $scope1_id) });
			_patch_child_end();
			_scope($scope1_id, { unit: $scope0_page && unit }, "__tests__/template.marko", "2:2", { unit: "3:10" });
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/open#2", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
