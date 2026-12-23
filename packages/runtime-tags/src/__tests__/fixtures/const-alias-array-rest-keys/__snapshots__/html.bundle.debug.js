// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let names = [
		"Ann",
		"Bob",
		"Cat"
	];
	const [first, ...others] = names;
	const { length: $length } = others;
	_html(`<button>remove</button>${_el_mark($scope0_id, "#button/0")}<p>${_text_mark($scope0_id, "#text/1", first)}, then ${_text_mark($scope0_id, "#text/2", others[0], 2)}, ${_text_mark($scope0_id, "#text/3", $length, 2)} in all</p><p>${_text_mark($scope0_id, "#text/4", names[2])}</p>`);
	const [, ...shown] = names;
	const { length: $length3, ...items } = shown || {};
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "#text/0", JSON.stringify(items))}</p>`);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:2");
			return 0;
		}
	}, $scope0_id, "#text/5", 1, _write_guard($scope0_reason, 0), 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		names,
		items: _write_if($scope0_reason, 0) && items
	}, "__tests__/template.marko", 0, {
		names: "1:6",
		items: "10:23"
	});
}, 1);
