// tags/card.marko
function $g() {
	return "-";
}
_resume("__tests__/tags/card.marko/fn/$g#0", $g);
var card_default = _template("__tests__/tags/card.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	const g = open ? input.fn : $g;
	_html(`<output></output>${_el_mark($scope0_id, "#output/0")}<button>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/tags/card.marko/effect#1");
	_script($scope0_id, "__tests__/tags/card.marko/effect/g#2");
	_scope($scope0_id, {
		input_fn: input.fn,
		open,
		g
	}, "__tests__/tags/card.marko", 0, {
		input_fn: ["input.fn"],
		open: "1:6",
		g: "2:8"
	});
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $rendered;
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$rendered = 1;
			const $childScope = _peek_scope_id();
			card_default({ fn: _resume_scoped(function() {
				return "f:" + input.label;
			}, "__tests__/template.marko/fn/$fn#0", $scope1_id) });
			_scope($scope1_id, {
				_: _scope_with_id($scope0_id),
				"#childScope/0": _write_if($scope0_reason, 2) && _existing_scope($childScope)
			}, "__tests__/template.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", _write_guard($scope0_reason, 0), $wg__input_show);
	_scope($scope0_id, { input_label: ($wg__input_show || $rendered) && input.label }, "__tests__/template.marko", 0, { input_label: ["input.label"] });
}, 1);
