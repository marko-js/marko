// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $n__closures = new Set();
	let n = 0;
	_html(`<button>inc</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", n ? Promise.resolve(n) : Promise.reject(new Error("fail")), (x) => {
			const $scope4_id = _scope_id();
			_html(`<p>${_text_mark($scope4_id, "#text/0", x)}</p>`);
			_script($scope4_id, "__tests__/template.marko/effect/x#4");
			_scope($scope4_id, { x }, "__tests__/template.marko", "5:4", { x: "5:10" });
		});
		_subscribe($n__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), "__tests__/template.marko/subscribe/n#1", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("loading");
	}, (err) => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`caught ${_text_mark($scope3_id, "#text/0", err.message, _write_guard($scope3_reason, 0) * 2)}`);
		_write_if($scope3_reason, 0) && _scope($scope3_id, {}, "__tests__/template.marko", "9:4");
	}, "__tests__/template.marko/content#2", "__tests__/template.marko/content#3");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		n,
		"ClosureScopes:n/3": $n__closures
	}, "__tests__/template.marko", 0, { n: "1:6" });
}, 1);
