// tags/card.marko
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 0, 0, _write_guard($scope0_reason, 0));
	_html("</div>");
	_write_if($scope0_reason, 0) && _scope($scope0_id, {}, "__tests__/tags/card.marko", 0);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_p = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let native = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_await($scope0_id, "#text/1", input.p, (v) => {
		const $scope1_id = _scope_id();
		_html(`<span>${_text_mark($scope1_id, "#text/0", v, $wg__input_p)}</span>`);
		_write_if($scope0_reason, 0) && _scope($scope1_id, {}, "__tests__/template.marko", "4:2");
	}, $wg__input_p);
	_dynamic_tag($scope0_id, "#text/2", native ? "b" : card_default, {}, _content_resume("__tests__/template.marko/content#1", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html("body");
	}, $scope0_id));
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { native }, "__tests__/template.marko", 0, { native: "2:6" });
}, 1);
