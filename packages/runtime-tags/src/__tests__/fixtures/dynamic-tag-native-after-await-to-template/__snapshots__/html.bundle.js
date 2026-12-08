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
	const $scope0_reason = _scope_reason(), $wg__input_p = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let native = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_await($scope0_id, "b", input.p, (v) => {
		const $scope1_id = _scope_id();
		_html(`<span>${_text_mark($scope1_id, "a", v, $wg__input_p)}</span>`);
		_write_if($scope0_reason, 0) && _scope($scope1_id, {});
	}, $wg__input_p);
	_dynamic_tag($scope0_id, "c", "b", {}, _content_resume("a0", () => {
		_scope_id();
		_scope_reason();
		_html("body");
	}, $scope0_id));
	_script($scope0_id, "a1");
	_scope($scope0_id, { g: native });
}, 1);
