// tags/counter.marko
var counter_default = _template("__tests__/tags/counter.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = input.start;
	const $return = count;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/counter.marko/effect#1");
	_scope($scope0_id, {
		input,
		"#TagVariableChange": _resume_scoped(function(next) {
			count = next;
		}, "__tests__/tags/counter.marko/fn/$valueChange#0", $scope0_id) || void 0
	}, "__tests__/tags/counter.marko", 0, { input: 0 });
	return $return;
});

// tags/pair.marko
var pair_default = _template("__tests__/tags/pair.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = input.start;
	const $return = {
		value,
		valueChange: _resume_scoped(function(next) {
			value = next;
		}, "__tests__/tags/pair.marko/fn/$_return#0", $scope0_id)
	};
	_html(`<button>${_text_mark($scope0_id, "#text/1", value)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/pair.marko/effect#1");
	_scope($scope0_id, { input }, "__tests__/tags/pair.marko", 0, { input: 0 });
	return $return;
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id();
	let count = counter_default({
		start: 1,
		step: _resume_scoped(function() {
			count += 1;
		}, "__tests__/template.marko/fn/$step#0", $scope0_id)
	});
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/count#3");
	const $childScope2 = _peek_scope_id();
	let { valueChange: $valueChange, value } = pair_default({
		start: 10,
		step: _resume_scoped(function() {
			value = value + 1;
		}, "__tests__/template.marko/fn/$step2#1", $scope0_id)
	});
	_var($scope0_id, "#scopeOffset/3", $childScope2, "__tests__/template.marko/var/$pattern#4");
	const $childScope3 = _peek_scope_id();
	let { valueChange: $valueChange2, value: other } = pair_default({
		start: 20,
		step: _resume_scoped(function() {
			other++;
		}, "__tests__/template.marko/fn/$step3#2", $scope0_id)
	});
	_var($scope0_id, "#scopeOffset/5", $childScope3, "__tests__/template.marko/var/$pattern2#5");
	_html(`<p>${_text_mark($scope0_id, "#text/6", count)} ${_text_mark($scope0_id, "#text/7", value, 2)} ${_text_mark($scope0_id, "#text/8", other, 2)}</p>`);
	_scope($scope0_id, {
		count,
		value,
		$valueChange,
		other,
		$valueChange2,
		"#childScope/0": _existing_scope($childScope),
		"#childScope/2": _existing_scope($childScope2),
		"#childScope/4": _existing_scope($childScope3)
	}, "__tests__/template.marko", 0, {
		count: "1:10",
		value: "2:9",
		$valueChange: "2:35",
		other: "3:16",
		$valueChange2: "3:42"
	});
}, 1);
