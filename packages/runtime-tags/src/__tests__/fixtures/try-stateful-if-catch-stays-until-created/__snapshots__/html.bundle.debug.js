// template.marko
function len(data) {
	return data.label.length;
}
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_data = _write_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_data = _write_if($scope0_reason, 2), $wi__input_title = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_data__closures;
	let $input_title__closures;
	const $open__closures = new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_data__closures ||= new Set();
			$input_title__closures ||= new Set();
			_try($scope1_id, "#text/0", () => {
				const $scope2_reason = _scope_reason();
				const $scope2_id = _scope_id();
				_html(`<h2>${_text_mark($scope2_id, "#text/0", input.title, _write_guard($scope0_reason, 1))}</h2><button>log</button>${_el_mark($scope2_id, "#button/1")}`);
				_if(() => {
					if (open) {
						const $scope3_id = _scope_id();
						_html(`<p>${_text_mark($scope3_id, "#text/0", len(input.data), $wg__input_data)}</p>`);
						_subscribe($wi__input_data && $input_data__closures, _scope($scope3_id, {}, "__tests__/template.marko", "10:6"), "__tests__/template.marko/subscribe/input_data#4", $wg__input_data);
						return 0;
					}
				}, $scope2_id, "#text/2", 1, 1, 0, 0, 1);
				_script($scope2_id, "__tests__/template.marko/effect#1");
				_subscribe($open__closures, _subscribe($wi__input_title && $input_title__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "7:4"), "__tests__/template.marko/subscribe/input_title#2"), "__tests__/template.marko/subscribe/open#3");
			}, void 0, () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html("caught");
			}, 0, "__tests__/template.marko/content#5");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/1", $wg__input_show, $wg__input_show);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		input_title: ($wg__input_show || $input_data__closures) && input.title,
		input_data: ($wg__input_show || $input_data__closures) && input.data,
		open,
		"ClosureScopes:input_data/9": $wi__input_data && $input_data__closures,
		"ClosureScopes:input_title/8": $wi__input_title && $input_title__closures,
		"ClosureScopes:open/10": $open__closures
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		input_data: ["input.data"],
		open: "4:6"
	});
}, 1);
