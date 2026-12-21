// child.marko
var child_default = _template("__tests__/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<span>loaded</span>");
});

// fail.marko
var fail_default = _template("__tests__/fail.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<span>child</span>");
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "__tests__/child.marko", flush$1, "ready:__tests__/child.marko");
const $Fail_withLoadAssets = withLoadAssets(() => fail_default, "__tests__/fail.marko", flush$1, "ready:__tests__/fail.marko");
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $show__closures = new Set();
	let show = false;
	_try($scope0_id, "#text/0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (show) {
				const $scope5_id = _scope_id();
				$Child_withLoadAssets({});
				_scope($scope5_id, {}, "__tests__/template.marko", "8:4");
				return 0;
			}
		}, $scope1_id, "#text/0");
		_await($scope1_id, "#text/1", resolveAfter("ok", 2), (value) => {
			const $scope6_id = _scope_id();
			let count = 0;
			let text = "ok";
			_html(`<input${_attr_input_value($scope6_id, "#input/0", text, _resume_scoped(function(next) {
				if (next.length < 5) text = next;
			}, "__tests__/template.marko/fn/$valueChange#0", $scope6_id))}>${_el_mark($scope6_id, "#input/0")}<button>${_escape(value)} ${_text_mark($scope6_id, "#text/3", count, 2)}</button>${_el_mark($scope6_id, "#button/1")}`);
			_script($scope6_id, "__tests__/template.marko/effect#6");
			_scope($scope6_id, { count }, "__tests__/template.marko", "9:4", {
				count: "10:10",
				"ControlledHandler:#input/0": ["valueChange", "12:23"]
			});
		});
		_subscribe($show__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "7:2"), "__tests__/template.marko/subscribe/show#3");
	}, () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko/content#5");
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_try($scope2_id, "#text/0", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_if(() => {
				if (show) {
					const $scope9_id = _scope_id();
					$Fail_withLoadAssets({});
					_scope($scope9_id, {}, "__tests__/template.marko", "19:6");
					return 0;
				}
			}, $scope3_id, "#text/0");
			_subscribe($show__closures, _scope($scope3_id, {
				_: _scope_with_id($scope2_id),
				"ClosureSignalIndex:show/3": 1
			}, "__tests__/template.marko", "18:4"), "__tests__/template.marko/subscribe/show#4");
		}, void 0, (err) => {
			const $scope8_reason = _scope_reason();
			const $scope8_id = _scope_id();
			_html(`<em>${_text_mark($scope8_id, "#text/0", err.message, _write_guard($scope8_reason, 0))}</em>`);
			_write_if($scope8_reason, 0) && _scope($scope8_id, {}, "__tests__/template.marko", "20:6");
		}, 0, "__tests__/template.marko/content#8");
		_await($scope2_id, "#text/1", resolveAfter("caught", 2), (value) => {
			const $scope10_id = _scope_id();
			let count = 0;
			let text = "ok";
			_html(`<input${_attr_input_value($scope10_id, "#input/0", text, _resume_scoped(function(next) {
				if (next.length < 5) text = next;
			}, "__tests__/template.marko/fn/$valueChange2#1", $scope10_id))}>${_el_mark($scope10_id, "#input/0")}<button>${_escape(value)} ${_text_mark($scope10_id, "#text/3", count, 2)}</button>${_el_mark($scope10_id, "#button/1")}`);
			_script($scope10_id, "__tests__/template.marko/effect#9");
			_scope($scope10_id, { count }, "__tests__/template.marko", "22:4", {
				count: "23:10",
				"ControlledHandler:#input/0": ["valueChange", "25:23"]
			});
		});
		_scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "17:2");
	}, () => {
		_scope_reason();
		const $scope7_id = _scope_id();
		_html("loading");
	}, void 0, "__tests__/template.marko/content#7");
	_script($scope0_id, "__tests__/template.marko/effect#2", 0);
	_scope($scope0_id, { "ClosureScopes:show/3": $show__closures }, "__tests__/template.marko", 0);
	_resume_branch($scope0_id);
}, 1);
