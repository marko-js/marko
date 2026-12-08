// tags/card.marko
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 0, 0, _write_guard($scope0_reason, 0));
	_html("</div>");
	_write_if($scope0_reason, 0) && _scope($scope0_id, {});
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let native = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_dynamic_tag($scope0_id, "b", card_default, {}, _content_resume("a0", () => {
		_scope_id();
		_scope_reason();
		_html("body");
	}, $scope0_id));
	_script($scope0_id, "a1");
	_scope($scope0_id, { c: native });
}, 1);
