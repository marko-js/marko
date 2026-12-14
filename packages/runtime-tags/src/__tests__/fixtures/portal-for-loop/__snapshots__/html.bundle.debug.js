// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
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
		const $for_content__item_name__closures = new Set();
		const $portal_mask = _portal_attr("#list", "data-first", item.id === 1 && "yes");
		const $portal_class = _portal_class("#list", `item-${item.id}`);
		_portal_resume($scope1_id, "__tests__/template.marko_1_#portal_resume#0/portal", $portal_mask || $portal_class, {
			"Portal:2": "#list",
			"Portal:1": $portal_mask,
			"Portal:0": $portal_class
		}, 0, "Portal:2");
		_portal_body("#list", () => {
			const $scope2_id = _scope_id();
			_html(`<div class=row>${_text_mark($scope2_id, "#text/0", item.name)}</div>`);
			_subscribe($for_content__item_name__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:4"), "__tests__/template.marko_2_item_name#1:5/subscribe");
		}, $scope1_id, "#portal/1");
		_scope($scope1_id, { "ClosureScopes:item_name/6": $for_content__item_name__closures }, "__tests__/template.marko", "6:2");
	}, (i) => i.id, $scope0_id, "#text/0");
	_html(`<button id=add>Add</button>${_el_mark($scope0_id, "#button/1")}<button id=drop>Drop</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { items }, "__tests__/template.marko", 0, { items: "1:6" });
}, 1);
