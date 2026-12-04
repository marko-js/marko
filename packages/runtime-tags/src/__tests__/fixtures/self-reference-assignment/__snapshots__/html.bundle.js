// tags/counter.marko
var counter_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = input.start;
	const $return = count;
	_html(`<button>${_text_mark($scope0_id, "b", count)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b1");
	_scope($scope0_id, {
		d: input,
		U: _resume_scoped(function(next) {
			count = next;
		}, "b0", $scope0_id) || void 0
	});
	return $return;
});

// tags/pair.marko
var pair_default = _template("c", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let value = input.start;
	const $return = {
		value,
		valueChange: _resume_scoped(function(next) {
			value = next;
		}, "c0", $scope0_id)
	};
	_html(`<button>${_text_mark($scope0_id, "b", value)}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "c1");
	_scope($scope0_id, { d: input });
	return $return;
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id();
	let count = counter_default({
		start: 1,
		step: _resume_scoped(function() {
			count += 1;
		}, "a0", $scope0_id)
	});
	_var($scope0_id, "b", $childScope, "a3");
	const $childScope2 = _peek_scope_id();
	let { valueChange: $valueChange, value } = pair_default({
		start: 10,
		step: _resume_scoped(function() {
			value = value + 1;
		}, "a1", $scope0_id)
	});
	_var($scope0_id, "d", $childScope2, "a4");
	const $childScope3 = _peek_scope_id();
	let { valueChange: $valueChange2, value: other } = pair_default({
		start: 20,
		step: _resume_scoped(function() {
			other++;
		}, "a2", $scope0_id)
	});
	_var($scope0_id, "f", $childScope3, "a5");
	_html(`<p>${_text_mark($scope0_id, "g", count)} ${_text_mark($scope0_id, "h", value, 2)} ${_text_mark($scope0_id, "i", other, 2)}</p>`);
	_scope($scope0_id, {
		j: count,
		l: value,
		m: $valueChange,
		o: other,
		p: $valueChange2,
		a: _existing_scope($childScope),
		c: _existing_scope($childScope2),
		e: _existing_scope($childScope3)
	});
}, 1);
