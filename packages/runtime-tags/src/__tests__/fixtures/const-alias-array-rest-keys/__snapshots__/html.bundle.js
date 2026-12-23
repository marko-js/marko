// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let names = [
		"Ann",
		"Bob",
		"Cat"
	];
	const [first, ...others] = names;
	const { length: $length } = others;
	_html(`<button>remove</button>${_el_mark($scope0_id, "a")}<p>${_text_mark($scope0_id, "b", first)}, then ${_text_mark($scope0_id, "c", others[0], 2)}, ${_text_mark($scope0_id, "d", $length, 2)} in all</p><p>${_text_mark($scope0_id, "e", names[2])}</p>`);
	const [, ...shown] = names;
	const { length: $length3, ...items } = shown || {};
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "a", JSON.stringify(items))}</p>`);
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "f", 1, _write_guard($scope0_reason, 0), 0, 0, 1);
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		j: names,
		q: _write_if($scope0_reason, 0) && items
	});
}, 1);
