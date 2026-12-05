// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $value__closures = new Set();
	let value = "first";
	let more = false;
	let label = "idle";
	const $quietFn = _resume_scoped(function() {
		return value = new Promise((resolve) => {
			globalThis.settle = resolve;
		});
	}, "__tests__/template.marko_0/quietFn2", $scope0_id);
	let [quiet] = _action($scope0_id, "__tests__/template.marko_0_$pattern#11/action");
	const $passedFn = _resume_scoped(function() {
		return value = new Promise((resolve) => {
			globalThis.settle = resolve;
		});
	}, "__tests__/template.marko_0/passedFn2", $scope0_id);
	let [passed] = _action($scope0_id, "__tests__/template.marko_0_$pattern2#14/action");
	const actions = { passed };
	const $loadFn = _resume_scoped(function() {
		label = "loading";
		more = true;
		return value = new Promise((resolve) => {
			globalThis.settle = resolve;
		});
	}, "__tests__/template.marko_0/loadFn2", $scope0_id);
	let [load] = _action($scope0_id, "__tests__/template.marko_0_$pattern3#19/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", label)}</p><button>load</button>${_el_mark($scope0_id, "#button/1")}<button>quiet</button>${_el_mark($scope0_id, "#button/2")}<button>passed</button>${_el_mark($scope0_id, "#button/3")}`);
	_try($scope0_id, "#text/4", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", value, (v) => {
			const $scope5_id = _scope_id();
			_html(`<b>${_text_mark($scope5_id, "#text/0", v)}</b>`);
			_scope($scope5_id, {}, "__tests__/template.marko", "27:4");
		});
		_subscribe($value__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "26:2"), "__tests__/template.marko_1_value#0:6/subscribe", 0);
		_resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("<i>placeholder</i>");
	}, void 0, "__tests__/template.marko_4*content");
	_if(() => {
		if (more) {
			const $scope2_id = _scope_id();
			_try($scope2_id, "#text/0", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "#text/0", value, (v) => {
					const $scope7_id = _scope_id();
					_html(`<u>${_text_mark($scope7_id, "#text/0", v)}</u>`);
					_scope($scope7_id, {}, "__tests__/template.marko", "32:6");
				});
				_subscribe($value__closures, _scope($scope3_id, {
					_: _scope_with_id($scope2_id),
					"ClosureSignalIndex:value/21": 1
				}, "__tests__/template.marko", "31:4"), "__tests__/template.marko_3_value#0:6/subscribe", 0);
				_resume_branch($scope3_id);
			}, () => {
				_scope_reason();
				const $scope6_id = _scope_id();
				_html("<i>new placeholder</i>");
			}, void 0, "__tests__/template.marko_6*content");
			_scope($scope2_id, {}, "__tests__/template.marko", "30:2");
			return 0;
		}
	}, $scope0_id, "#text/5");
	_script($scope0_id, "__tests__/template.marko_0_actions_passed#17");
	_script($scope0_id, "__tests__/template.marko_0_quiet#12");
	_script($scope0_id, "__tests__/template.marko_0_load#20");
	_scope($scope0_id, {
		value,
		label,
		$quietFn,
		quiet,
		$passedFn,
		actions_passed: actions.passed,
		$loadFn,
		load,
		"ClosureScopes:value/21": $value__closures
	}, "__tests__/template.marko", 0, {
		value: "1:6",
		label: "3:8",
		$quietFn: 0,
		quiet: "4:10",
		$passedFn: 0,
		actions_passed: ["actions.passed", "14:8"],
		$loadFn: 0,
		load: "15:10"
	});
}, 1);
