// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let items = [{
		id: 1,
		name: "One"
	}, {
		id: 2,
		name: "Two"
	}];
	_html("<div id=list></div>");
	_for_of(items, (item) => {
		const $scope1_id = _scope_id();
		const $for_content__item_name__closures = /* @__PURE__ */ new Set();
		const $portal_mask = _portal_attr("#list", "data-first", item.id === 1 && "yes");
		const $portal_class = _portal_class("#list", `item-${item.id}`);
		_portal_resume($scope1_id, "a0", $portal_mask || $portal_class, {
			"S2": "#list",
			"S1": $portal_mask,
			"S0": $portal_class
		}, 0, "S2");
		_portal_body("#list", () => {
			const $scope2_id = _scope_id();
			_html(`<div class=row>${_text_mark($scope2_id, "a", item.name)}</div>`);
			_subscribe($for_content__item_name__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a1");
		}, $scope1_id, "b");
		_scope($scope1_id, { g: $for_content__item_name__closures });
	}, (i) => i.id, $scope0_id, "a");
	_html(`<button id=add>Add</button>${_el_mark($scope0_id, "b")}<button id=drop>Drop</button>${_el_mark($scope0_id, "c")}`);
	_script($scope0_id, "a2");
	_scope($scope0_id, { d: items });
}, 1);
