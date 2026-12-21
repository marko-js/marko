// template.marko
var Row = class {
	constructor(n) {
		this.a = n;
	}
	get label() {
		return "label" + this.a;
	}
};
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let n = 1;
	_for_of([new Row(n)], ({ a, label: $temp_label2 }) => {
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "#text/0", a)} ${_text_mark($scope1_id, "#text/1", $temp_label2, 2)}</p>`);
		_if(() => {
			if (n) {
				const $scope3_id = _scope_id();
				const $temp_label = "shadow";
				_html(`<p>${_text_mark($scope3_id, "#text/0", $temp_label2)} ${_escape($temp_label)}</p>`);
				_scope($scope3_id, {}, "__tests__/template.marko", "13:4");
				return 0;
			}
		}, $scope1_id, "#text/2", 1, 1, 0, 0, 1);
		_scope($scope1_id, {}, "__tests__/template.marko", "11:2");
	}, 0, $scope0_id, "#text/0");
	const rows = [{
		a: n,
		c: n,
		e: n,
		nested: {
			d: n,
			f: n,
			deep: {
				h: n,
				i: n
			}
		}
	}];
	_for_of(rows, ({ a, ...r1 }) => {
		const $scope4_id = _scope_id();
		const { c: picked } = r1;
		_html(`<p>${_text_mark($scope4_id, "#text/0", a)} ${_text_mark($scope4_id, "#text/1", picked, 2)} ${_text_mark($scope4_id, "#text/2", r1.e, 2)}</p>`);
		_scope($scope4_id, {}, "__tests__/template.marko", "21:2");
	}, 0, $scope0_id, "#text/1", 1, 1, 0, 0, 1);
	_for_of(rows, ({ a, ...r1 }) => {
		const $scope5_id = _scope_id();
		const { nested: { d, ...r2 } } = r1;
		_html(`<p>${_text_mark($scope5_id, "#text/0", a)} ${_text_mark($scope5_id, "#text/1", JSON.stringify(r2), 2)}</p>`);
		_scope($scope5_id, {}, "__tests__/template.marko", "25:2");
	}, 0, $scope0_id, "#text/2", 1, 1, 0, 0, 1);
	_for_of(rows, ({ a, ...r1 }) => {
		const $scope6_id = _scope_id();
		const { nested: { deep: { h, ...r3 } } } = r1;
		_html(`<p>${_text_mark($scope6_id, "#text/0", a)} ${_text_mark($scope6_id, "#text/1", JSON.stringify(r3), 2)}</p>`);
		_scope($scope6_id, {}, "__tests__/template.marko", "29:2");
	}, 0, $scope0_id, "#text/3", 1, 1, 0, 0, 1);
	_for_of(rows, ({ a, nested: $temp5_nested }) => {
		const $scope7_id = _scope_id();
		_html(`<p>${_text_mark($scope7_id, "#text/0", $temp5_nested.f)}</p>`);
		_scope($scope7_id, {}, "__tests__/template.marko", "33:2");
	}, 0, $scope0_id, "#text/4", 1, 1, 0, 0, 1);
	_for_of(rows, ({ a, nested: $nested4 }) => {
		const $scope2_id = _scope_id();
		_if(() => {
			if (n) {
				const $scope8_id = _scope_id();
				const { d: $d, ...r2 } = $nested4;
				_html(`<p>${_text_mark($scope8_id, "#text/0", JSON.stringify(r2))}</p>`);
				_scope($scope8_id, {}, "__tests__/template.marko", "37:4");
				return 0;
			}
		}, $scope2_id, "#text/0", 1, 1, 0, 0, 1);
		_scope($scope2_id, {}, "__tests__/template.marko", "36:2");
	}, 0, $scope0_id, "#text/5");
	_for_of(rows, ({ a }) => {
		const $scope9_id = _scope_id();
		_html("<p>unread</p>");
		_scope($scope9_id, {}, "__tests__/template.marko", "42:2");
	}, 0, $scope0_id, "#text/6", 1, 1, 0, 0, 1);
	_html(`<button>Update</button>${_el_mark($scope0_id, "#button/7")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { n }, "__tests__/template.marko", 0, { n: "10:6" });
}, 1);
