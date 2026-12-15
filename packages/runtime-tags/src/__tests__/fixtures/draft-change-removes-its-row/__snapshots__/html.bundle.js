// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let items = [
		"a",
		"b",
		"c"
	];
	_for_of(items, (item) => {
		const $scope1_id = _scope_id();
		const $removeFn = _resume_scoped(function() {
			items = items.filter((it) => it !== item);
			return new Promise((resolve) => globalThis.settle = resolve);
		}, "a0", $scope1_id);
		let [remove, pending] = _action($scope1_id, "a1");
		_html(`<button>${_escape(item)} ${_text_mark($scope1_id, "c", pending ? "removing" : "", 2)}</button>${_el_mark($scope1_id, "a")}`);
		_script($scope1_id, "a2");
		_scope($scope1_id, {
			M: item,
			f: $removeFn,
			h: remove
		});
	}, (item) => item, $scope0_id, "a", 1, 1, 0, 0, 1);
	_scope($scope0_id, { b: items });
}, 1);
