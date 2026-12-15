// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = new Set();
	let value = "first";
	let label = "idle";
	const $loadFn = _resume_scoped(function() {
		label = "loading";
		return (value = new Promise((_, reject) => {
			globalThis.fail = reject;
		})).catch(() => {});
	}, "__tests__/template.marko_0/loadFn2", $scope0_id);
	let [load] = _action($scope0_id, "__tests__/template.marko_0_$pattern#7/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", label)}</p><button>load</button>${_el_mark($scope0_id, "#button/1")}`);
	_try($scope0_id, "#text/2", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", value, (v) => {
			const $scope4_id = _scope_id();
			_html(`<b>${_text_mark($scope4_id, "#text/0", v)}</b>`);
			_scope($scope4_id, {}, "__tests__/template.marko", "12:4");
		});
		_subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "11:2"), "__tests__/template.marko_1_value#0:3/subscribe", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html("<i>placeholder</i>");
	}, (err) => {
		const $scope3_reason = _scope_reason();
		const $scope3_id = _scope_id();
		_html(`<s>${_text_mark($scope3_id, "#text/0", err.message, _write_guard($scope3_reason, 0))}</s>`);
		_write_if($scope3_reason, 0) && _scope($scope3_id, {}, "__tests__/template.marko", "14:4");
	}, "__tests__/template.marko_2*content", "__tests__/template.marko_3*content");
	_script($scope0_id, "__tests__/template.marko_0_load#8");
	_scope($scope0_id, {
		label,
		$loadFn,
		load,
		"ClosureScopes:value/9": $value__closures
	}, "__tests__/template.marko", 0, {
		label: "2:8",
		$loadFn: 0,
		load: "3:10"
	});
}, 1);
