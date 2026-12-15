// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	let on = false;
	let names = "  ";
	let css = "color:; ;; --none: ";
	let to = "#on";
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const $portal_mask = _portal_class_item("body", "x", on) | _portal_attr("body", "data-x", on) << 1 | _portal_style_item("body", "--y", on) << 2;
			_portal_resume($scope1_id, "a0", $portal_mask, { "S0": $portal_mask }, 1);
			const $portal_target = to;
			const $portal_class = _portal_class($portal_target, names);
			const $portal_style = _portal_style($portal_target, css);
			_portal_resume($scope1_id, "a1", $portal_class || $portal_style, {
				"S3": $portal_target,
				"S1": $portal_class,
				"S2": $portal_style
			}, 1, "S3");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a");
	_html(`<button id=on>On</button>${_el_mark($scope0_id, "b")}<button id=show>Show</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		d: show,
		e: on,
		f: names,
		g: css,
		h: to
	});
}, 1);
