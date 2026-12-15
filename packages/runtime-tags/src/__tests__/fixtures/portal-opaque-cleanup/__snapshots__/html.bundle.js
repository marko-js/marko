// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	let style = "color:red;--x:1";
	let names = "extra";
	_html(`<button id=toggle>toggle</button>${_el_mark($scope0_id, "a")}<button id=update>update</button>${_el_mark($scope0_id, "b")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			const $portal_mask = _portal_class_item("body", "one two", open);
			const $portal_style = _portal_style("body", style);
			_portal_resume($scope1_id, "a0", $portal_mask || $portal_style, {
				"S1": $portal_mask,
				"S0": $portal_style
			}, 1);
			const $portal_class = _portal_class("body", names);
			_portal_resume($scope1_id, "a1", $portal_class, { "S2": $portal_class }, 1);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "c");
	_script($scope0_id, "a2");
	_scope($scope0_id, {
		d: open,
		e: style,
		f: names
	});
}, 1);
