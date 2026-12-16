// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = false;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			const $shared = _shared("__tests__/template.marko_1_#shared#0/shared", () => {
				const $scope2_id = _scope_id();
				_html("<aside>shared</aside>");
				_script($scope2_id, "__tests__/template.marko_2", 0);
				_scope($scope2_id, {}, "__tests__/template.marko", "4:4");
				_resume_branch($scope2_id);
			}, $scope1_id, "#shared/0");
			_scope($scope1_id, {}, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { show }, "__tests__/template.marko", 0, { show: "1:6" });
}, 1);
