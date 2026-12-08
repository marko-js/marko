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
	const $scope0_reason = _scope_reason(), $wg__input_p = _write_guard($scope0_reason, 0), $wi__input_p = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $native__closures = new Set();
	const $input_p__closures = new Set();
	let native = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", input.p, (v) => {
			const $scope2_id = _scope_id();
			const $await_content__v__closures = new Set();
			_dynamic_tag($scope2_id, "#text/0", native ? "b" : card_default, {}, _content_resume("__tests__/template.marko_4*content", () => {
				const $scope4_id = _scope_id();
				const $scope4_reason = _scope_reason();
				_html(_text_mark($scope4_id, "#text/0", v, $wg__input_p * 2));
				_subscribe($wi__input_p && $await_content__v__closures, _scope($scope4_id, { _: _scope_with_id($scope2_id) }, "__tests__/template.marko", "7:8"), "__tests__/template.marko_4_v#2:2/subscribe", $wg__input_p);
			}, $scope2_id));
			_subscribe($native__closures, _scope($scope2_id, {
				v,
				"ClosureScopes:v/8": $wi__input_p && $await_content__v__closures
			}, "__tests__/template.marko", "6:4", { v: "6:10" }), "__tests__/template.marko_2_native#0:5/subscribe");
		});
		_subscribe($wi__input_p && $input_p__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:2"), "__tests__/template.marko_1_input_p#0:4/subscribe", 0);
		$wg__input_p && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko_3*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		native,
		"ClosureScopes:native/7": $native__closures,
		"ClosureScopes:input_p/6": $wi__input_p && $input_p__closures
	}, "__tests__/template.marko", 0, { native: "2:6" });
}, 1);
