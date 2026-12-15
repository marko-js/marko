// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	let style = "color:red;--x:1";
	let names = "extra";
	_html(`<button id=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}<button id=update>update</button>${_el_mark($scope0_id, "#button/1")}`);
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			const $portal_mask = _portal_class_item("body", "one two", open);
			const $portal_style = _portal_style("body", style);
			_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#0/portal", $portal_mask || $portal_style, {
				"Portal:1": $portal_mask,
				"Portal:0": $portal_style
			}, 1);
			const $portal_class = _portal_class("body", names);
			_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#1/portal", $portal_class, { "Portal:2": $portal_class }, 1);
			_scope($scope1_id, {}, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/2");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		open,
		style,
		names
	}, "__tests__/template.marko", 0, {
		open: "1:6",
		style: "2:6",
		names: "3:6"
	});
}, 1);
