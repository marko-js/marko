// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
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
		}, "__tests__/template.marko_1/removeFn2", $scope1_id);
		let [remove, pending] = _action($scope1_id, "__tests__/template.marko_1_$pattern#6/action");
		_html(`<button>${_escape(item)} ${_text_mark($scope1_id, "#text/2", pending ? "removing" : "", 2)}</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko_1_remove#7");
		_scope($scope1_id, {
			"#LoopKey": item,
			$removeFn,
			remove
		}, "__tests__/template.marko", "2:2", {
			"#LoopKey": "2:6",
			$removeFn: 0,
			remove: "3:12"
		});
	}, (item) => item, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_scope($scope0_id, { items }, "__tests__/template.marko", 0, { items: "1:8" });
}, 1);
