// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let items = [
		"a",
		"b",
		"c"
	];
	let index = 0;
	_html(`<div>${_text_mark($scope0_id, "#text/0", items[0])}</div><div>${_text_mark($scope0_id, "#text/1", items[index])}</div><button>Update</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		items,
		index
	}, "__tests__/template.marko", 0, {
		items: "1:5",
		index: "2:5"
	});
}, 1);
