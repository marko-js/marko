// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $other__closures = new Set();
	const $value__closures = new Set();
	let other = Promise.resolve("other");
	let value = Promise.resolve("first");
	const $loadFn = _resume_scoped(function() {
		value = new Promise(() => {});
	}, "__tests__/template.marko_0/loadFn2", $scope0_id);
	let [load, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#8/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", pending ? "pending" : "idle")}</p><button class=plain>plain</button>${_el_mark($scope0_id, "#button/1")}<button class=load>load</button>${_el_mark($scope0_id, "#button/2")}`);
	_try($scope0_id, "#text/3", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", other, (v) => {
			const $scope4_id = _scope_id();
			_html(`<u>${_text_mark($scope4_id, "#text/0", v)}</u>`);
			_scope($scope4_id, {}, "__tests__/template.marko", "10:4");
		});
		_subscribe($other__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "9:2"), "__tests__/template.marko_1_other#0:5/subscribe", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("<i>other loading</i>");
	}, void 0, "__tests__/template.marko_3*content");
	_try($scope0_id, "#text/4", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "#text/0", value, (v) => {
			const $scope6_id = _scope_id();
			_html(`<b>${_text_mark($scope6_id, "#text/0", v)}</b>`);
			_scope($scope6_id, {}, "__tests__/template.marko", "14:4");
		});
		_subscribe($value__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "13:2"), "__tests__/template.marko_2_value#0:6/subscribe", 0);
		_resume_branch($scope2_id);
	}, () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_html("<i>loading</i>");
	}, void 0, "__tests__/template.marko_5*content");
	_script($scope0_id, "__tests__/template.marko_0_load#9");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		$loadFn,
		load,
		"ClosureScopes:other/11": $other__closures,
		"ClosureScopes:value/12": $value__closures
	}, "__tests__/template.marko", 0, {
		$loadFn: 0,
		load: "3:10"
	});
}, 1);
