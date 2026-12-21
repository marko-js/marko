// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	_for_of(["a", "b"], (item, index) => {
		const $scope1_id = _scope_id();
		const Key = { content: _content("__tests__/template.marko/content#1", () => {
			const $scope2_id = _scope_id();
			_scope_reason();
			_html(_escape(index));
			_scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:4");
		}, $scope1_id) };
		_if(() => {
			if (show) {
				const $scope3_id = _scope_id();
				Key.content({});
				_scope($scope3_id, {}, "__tests__/template.marko", "5:4");
				return 0;
			}
		}, $scope1_id, "#text/0");
		_scope($scope1_id, {
			"#LoopKey": index,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { "#LoopKey": "2:12" });
	}, 0, $scope0_id, "#text/0", 1, 0);
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { show }, "__tests__/template.marko", 0, { show: "1:6" });
}, 1);
