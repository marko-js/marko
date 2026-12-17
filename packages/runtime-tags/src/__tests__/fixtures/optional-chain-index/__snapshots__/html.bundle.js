// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let row = null;
	let key = "a";
	_html(`<output>${_text_mark($scope0_id, "a", "none")}</output><button>toggle</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		c: row,
		e: key
	});
}, 1);
