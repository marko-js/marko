// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	let on = false;
	let names = "  ";
	let css = "color:; ;; --none: ";
	let to = "#on";
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			const $portal_mask = _portal_class_item("body", "x", on) | _portal_attr("body", "data-x", on && "yes") << 1 | _portal_style_item("body", "--y", on && "1") << 2;
			_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#0/portal", $portal_mask, { "Portal:0": $portal_mask }, 1);
			const $portal_target = to;
			const $portal_class = _portal_class($portal_target, names);
			const $portal_style = _portal_style($portal_target, css);
			_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#1/portal", $portal_class || $portal_style, {
				"Portal:3": $portal_target,
				"Portal:1": $portal_class,
				"Portal:2": $portal_style
			}, 1, "Portal:3");
			_scope($scope1_id, {}, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button id=on>On</button>${_el_mark($scope0_id, "#button/1")}<button id=show>Show</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		show,
		on,
		names,
		css,
		to
	}, "__tests__/template.marko", 0, {
		show: "1:6",
		on: "2:6",
		names: "3:6",
		css: "4:6",
		to: "5:6"
	});
}, 1);
