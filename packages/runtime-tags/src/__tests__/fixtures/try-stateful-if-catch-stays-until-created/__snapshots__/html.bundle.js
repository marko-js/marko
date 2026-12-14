// template.marko
function len(data) {
	return data.label.length;
}
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_data = _write_guard($scope0_reason, 2), $wg__input_show = _write_guard($scope0_reason, 0), $wi__input_data = _write_if($scope0_reason, 2), $wi__input_title = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_data__closures;
	let $input_title__closures;
	const $open__closures = /* @__PURE__ */ new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			$input_data__closures ||= /* @__PURE__ */ new Set();
			$input_title__closures ||= /* @__PURE__ */ new Set();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_html(`<h2>${_text_mark($scope2_id, "a", input.title, _write_guard($scope0_reason, 1))}</h2><button>log</button>${_el_mark($scope2_id, "b")}`);
				_if(() => {
					{
						const $scope3_id = _scope_id();
						_html(`<p>${_text_mark($scope3_id, "a", len(input.data), $wg__input_data)}</p>`);
						_subscribe($wi__input_data && $input_data__closures, _scope($scope3_id, {}), "a0", $wg__input_data);
						return 0;
					}
				}, $scope2_id, "c", 1, 1, 0, 0, 1);
				_script($scope2_id, "a1");
				_subscribe($open__closures, _subscribe($wi__input_title && $input_title__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a2"), "a3");
			}, void 0, () => {
				_scope_reason();
				_scope_id();
				_html("caught");
			}, 0, "a4");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", $wg__input_show, $wg__input_show);
	_script($scope0_id, "a5");
	_scope($scope0_id, {
		f: ($wg__input_show || $input_data__closures) && input.title,
		g: ($wg__input_show || $input_data__closures) && input.data,
		h: open,
		j: $wi__input_data && $input_data__closures,
		i: $wi__input_title && $input_title__closures,
		k: $open__closures
	});
}, 1);
